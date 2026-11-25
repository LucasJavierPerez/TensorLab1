import { createServerFn } from "@tanstack/react-start";

const NOTEBOOK_CONTEXTS: Record<string, string> = {
  "01_sanidad_vegetal_mip.html": `
Notebook: Sanidad Vegetal y Manejo Integrado de Plagas (MIP)

Esta notebook aborda el monitoreo y control de plagas en cultivos agrícolas usando el enfoque MIP.

Conceptos clave:
- Nivel de Daño Económico (NDE): umbral de densidad poblacional de la plaga a partir del cual las pérdidas económicas superan el costo de control.
- Umbral de Acción (UA): nivel poblacional al que se toma la decisión de intervenir, típicamente 70-80% del NDE.
- Grados-día acumulados y monitoreo satelital NDVI para seguir desarrollo de plagas y vigor de cultivo.
- Curvas de crecimiento poblacional: modelos logísticos y exponenciales para proyectar infestaciones.
- Análisis costo-beneficio: comparación entre costo de aplicación de agroquímicos vs. pérdida evitada.
- Índices de infestación, métodos de muestreo (transectas, trampas, conteos visuales) y rotación de modos de acción para prevenir resistencia.

Modelos estadísticos usados: regresión logística, modelos de umbral, análisis de varianza.
`,

  "02_nutricion_suelos.html": `
Notebook: Nutrición de Cultivos y Fertilidad de Suelos

Esta notebook combina clustering multivariado, curvas de respuesta agronómica y geoestadística sobre 150 muestras espaciales de suelo (coordenadas X/Y, materia orgánica MO %, pH, fósforo P Bray ppm, potasio K meq/100g, conductividad eléctrica CE dS/m y rendimiento histórico kg/ha).

Conceptos y modelos clave:
- Zonificación de manejo por Clustering K-Means (k=3 zonas homogéneas): estandarización previa con StandardScaler sobre MO, P Bray, pH, K y CE, minimizando la suma de distancias cuadráticas intracluster. Permite prescripciones diferenciales por ambiente.
- Modelo de Respuesta de Mitscherlich para fertilización nitrogenada: Y = Y_max * (1 - exp(-c * (x + b))), donde Y_max es el rendimiento potencial, c el coeficiente de respuesta y b el nutriente nativo del suelo.
- Optimización económica de dosis de N: maximización del margen bruto (ingreso por rendimiento menos costo de urea) para calcular la dosis óptima económica de nitrógeno (kg N/ha).
- Geoestadística y Kriging Ordinario: cálculo del variograma experimental gamma(h) de materia orgánica en función de la distancia de separación entre muestras, y ajuste de un modelo exponencial con parámetros Nugget (variabilidad a corta distancia/error), Sill (meseta o varianza total) y Rango (distancia a partir de la cual las muestras son espacialmente independientes).

Librerías usadas: pandas, numpy, scikit-learn (KMeans, StandardScaler), scipy (curve_fit), Plotly.
`,

  "modulo_1_produccion_leche.html": `
Notebook: Producción de Leche — Curvas de Lactancia y Proyección

Esta notebook modela la producción individual y por rodeo en tambos lecheros.

Conceptos clave:
- Curva de lactancia: producción diaria de leche en función de los días en leche (DEL).
- Modelo de Wood: y(t) = a * t^b * e^(-ct), donde t = días en leche, a = escala, b = fase ascendente, c = tasa de declinación.
- Pico de lactancia (DEL 40-60), persistencia (P = -b/log(c)) y producción estandarizada a 305 días.
- Comparación entre vaquillonas 1er parto vs. vacas multíparas y proyección agregada por rodeo.
- Detección de anomalías en la producción diaria y proyección de series temporales con Prophet.

Modelos alternativos mencionados: Wilmink y polinomio de Ali-Schaeffer.
`,

  "modulo_2_nutricion.html": `
Notebook: Nutrición Animal — Balance de Raciones y Requerimientos

Esta notebook modela requerimientos nutricionales, eficiencia de conversión, consumo de materia seca (CMS), rumia y cadena forrajera para bovinos.

Conceptos clave:
- Requerimientos de mantenimiento y producción (energía metabolizable EM, proteína cruda PC, proteína metabolizable PM, fibra detergente neutro FDN).
- Consumo Voluntario estimado en % de peso vivo (MS) y balance energético/proteico de la ración.
- Tablas de composición de alimentos (silaje de maíz, pastura fresca, grano de maíz, expeller de soja) bajo referencias NRC.
- Optimización de raciones (programación lineal de mínimo costo con restricciones nutricionales) y modelado predictivo con SVR y XGBoost.
`,
};

export type ChatMessage = { role: "user" | "assistant"; content: string };

export const sendChatMessage = createServerFn({ method: "POST" }).handler(
  async ({
    data,
  }: {
    data: { message: string; notebookFile: string; history: ChatMessage[] };
  }) => {
    const { message, notebookFile, history } = data;

    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) throw new Error("GOOGLE_AI_API_KEY no configurada");

    const context = NOTEBOOK_CONTEXTS[notebookFile] ?? "";

    const systemPrompt = `Sos Lab AI, el asistente técnico de TensorLabs (estudio independiente de Ciencia de Datos e IA aplicada fundado por Lucas Pérez). El usuario está explorando una notebook demostrativa en Python y puede hacerte preguntas técnicas sobre los modelos, resultados o cómo trasladar estas técnicas a otras industrias (ventas, logística, manufactura, finanzas, salud, agro).

CONTEXTO DE LA NOTEBOOK ACTIVA:
${context}

Respondé de forma clara, concisa y técnica en español rioplatense/neutro. Si te preguntan algo fuera de esta notebook, respondé con criterio técnico de ciencia de datos. Evitá markdown complejo y mantené respuestas breves (máximo 3-4 párrafos).`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gemini-2.5-flash",
          messages: [
            { role: "system", content: systemPrompt },
            ...history,
            { role: "user", content: message },
          ],
          max_tokens: 600,
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Google AI error: ${err}`);
    }

    const result = (await response.json()) as {
      choices: { message: { content: string } }[];
    };
    return { reply: result.choices[0].message.content };
  }
);
