// Spanish and Portuguese texts of the interactive figures. A figure opened with ?lang=es or
// ?lang=pt uses them; anything missing here stays in English.
// tr('English text with {0}', value) translates a sentence; translateData(D) translates the names
// in a figure's data; decimal marks follow the language (see lang.separators).
const lang = (() => {
  const code = new URLSearchParams(location.search).get('lang');
  return ['es', 'pt'].includes(code) ? code : 'en';
})();
const TEXTS = {
  // Titles and descriptions of the four figures
  'Where my genome falls among sampled people': ['Dónde queda mi genoma entre las personas muestreadas', 'Onde meu genoma fica entre as pessoas amostradas'],
  'Map of genetic similarity between people from around the world, with me as a star.': ['Mapa de similitud genética entre personas de todo el mundo; yo soy la estrella.', 'Mapa de similaridade genética entre pessoas do mundo todo; eu sou a estrela.'],
  'My chromosomes, painted by ancestry': ['Mis cromosomas, pintados según la ancestría', 'Meus cromossomos, pintados por ancestralidade'],
  'My 22 pairs of chromosomes, coloured by the group of people each stretch resembles most.': ['Mis 22 pares de cromosomas, coloreados según el grupo de personas al que más se parece cada tramo.', 'Meus 22 pares de cromossomos, coloridos de acordo com o grupo de pessoas com que cada trecho mais se parece.'],
  'Mixtures that could explain my genome': ['Mezclas que podrían explicar mi genoma', 'Misturas que poderiam explicar meu genoma'],
  'Bars that show my genome as mixtures of present-day and ancient populations.': ['Barras que muestran mi genoma como mezclas de poblaciones actuales y antiguas.', 'Barras que mostram meu genoma como misturas de populações atuais e antigas.'],
  'Runs of homozygosity': ['Segmentos de homocigosidad', 'Segmentos de homozigosidade'],
  'Total length of runs of homozygosity in each population, with my own total as a line.': ['Longitud total de los segmentos de homocigosidad en cada población, con mi propio total como una línea.', 'Comprimento total dos segmentos de homozigosidade em cada população, com o meu próprio total como uma linha.'],

  // Axes, labels and hints
  'No data': ['Sin datos', 'Sem dados'],
  'Chromosome {0}, copy {1}<br>{2} to {3} Mb': ['Cromosoma {0}, copia {1}<br>{2} a {3} Mb', 'Cromossomo {0}, cópia {1}<br>{2} a {3} Mb'],
  'Position on the chromosome (Mb)': ['Posición en el cromosoma (Mb)', 'Posição no cromossomo (Mb)'],
  'Chromosome': ['Cromosoma', 'Cromossomo'],
  'fits': ['se ajusta', 'ajusta-se'],
  'rejected': ['rechazado', 'rejeitado'],
  'Model': ['Modelo', 'Modelo'],
  'Share of ancestry in the model (%)': ['Proporción de ancestría en el modelo (%)', 'Proporção de ancestralidade no modelo (%)'],
  'Rejected': ['Rechazado', 'Rejeitado'],
  '{0} Mb in {1} runs': ['{0} Mb en {1} segmentos', '{0} Mb em {1} segmentos'],
  'Median of {0} people': ['Mediana de {0} personas', 'Mediana de {0} pessoas'],
  'Total length of runs (Mb)': ['Longitud total (Mb)', 'Comprimento total (Mb)'],
  'Total length of runs, median per person (Mb, log scale)': ['Longitud total de los segmentos, mediana por persona (Mb, escala logarítmica)', 'Comprimento total dos segmentos, mediana por pessoa (Mb, escala logarítmica)'],
  'Total length of runs, median per person (Mb)': ['Longitud total de los segmentos, mediana por persona (Mb)', 'Comprimento total dos segmentos, mediana por pessoa (Mb)'],
  'Tap a mark to see what it is.': ['Toca una marca para ver qué es.', 'Toque em uma marca para ver o que é.'],
  'Point at a mark to see what it is.': ['Pasa el cursor sobre una marca para ver qué es.', 'Passe o cursor sobre uma marca para ver o que é.'],
  'Tap a mark to see the population and its share.': ['Toca una marca para ver la población y su proporción.', 'Toque em uma marca para ver a população e sua proporção.'],
  'Point at a mark to see the population and its share.': ['Pasa el cursor sobre una marca para ver la población y su proporción.', 'Passe o cursor sobre uma marca para ver a população e sua proporção.'],
  ' Tap a name in the legend to hide or show it.': [' Toca un nombre de la leyenda para ocultarlo o mostrarlo.', ' Toque em um nome da legenda para ocultá-lo ou mostrá-lo.'],
  ' Click a name in the legend to hide or show it.': [' Haz clic en un nombre de la leyenda para ocultarlo o mostrarlo.', ' Clique em um nome da legenda para ocultá-lo ou mostrá-lo.'],
  ' Drag to zoom in, and double-click to zoom out.': [' Arrastra para acercar y haz doble clic para alejar.', ' Arraste para aproximar e clique duas vezes para afastar.'],
  'Each bar is one possible mixture. Of {0} models, {1} fit my data, and the best {2} are too close to call': ['Cada barra es una mezcla posible. De {0} modelos, {1} se ajustan a mis datos, y los {2} mejores están demasiado igualados para elegir uno', 'Cada barra é uma mistura possível. De {0} modelos, {1} se ajustam aos meus dados, e os {2} melhores estão próximos demais para escolher um'],
  ' (the first {0} are shown)': [' (se muestran los primeros {0})', ' (os primeiros {0} são mostrados)'],
  '. A model that fits is possible, not proven.': ['. Un modelo que se ajusta es posible, no está demostrado.', '. Um modelo que se ajusta é possível, não comprovado.'],
  ' The faded bar is the best model without an Indigenous American source, and it is rejected.': [' La barra pálida es el mejor modelo sin una fuente indígena de las Américas, y se rechaza.', ' A barra clara é o melhor modelo sem uma fonte indígena das Américas, e é rejeitado.'],
  'Show the numbers': ['Mostrar los números', 'Mostrar os números'],
  'Population': ['Población', 'População'],
  'Region': ['Región', 'Região'],
  'People': ['Personas', 'Pessoas'],
  'Runs': ['Segmentos', 'Segmentos'],
  'Total (Mb)': ['Total (Mb)', 'Total (Mb)'],
  'p-value': ['Valor p', 'Valor p'],
  'Fits': ['Se ajusta', 'Ajusta-se'],
  'yes': ['sí', 'sim'],
  'no': ['no', 'não'],
  'Axes {0} and {1}': ['Ejes {0} y {1}', 'Eixos {0} e {1}'],
  'Axis {0} ({1}% of the first 10)': ['Eje {0} ({1} % de los 10 primeros)', 'Eixo {0} ({1}% dos 10 primeiros)'],
  'Me': ['Yo', 'Eu'],

  // Regions and groups
  'Africa': ['África', 'África'],
  'Europe': ['Europa', 'Europa'],
  'Middle East': ['Oriente Medio', 'Oriente Médio'],
  'Central & South Asia': ['Asia central y del sur', 'Ásia central e do sul'],
  'East Asia': ['Asia oriental', 'Leste da Ásia'],
  'Oceania': ['Oceanía', 'Oceania'],
  'Indigenous Americas': ['Américas indígenas', 'Américas indígenas'],
  'Admixed Americas': ['Américas mestizas', 'Américas miscigenadas'],
  'Uncertain': ['Incierto', 'Incerto'],
  'Present-day populations': ['Poblaciones actuales', 'Populações atuais'],
  'Ancient, last 2,500 years': ['Antiguas, últimos 2500 años', 'Antigas, últimos 2.500 anos'],
  'Ancient, 5,000 to 15,000 years': ['Antiguas, de 5000 a 15 000 años', 'Antigas, de 5.000 a 15.000 anos'],
  'North Africa and Levant': ['Norte de África y Levante', 'Norte da África e Levante'],
  'Iran or North Africa': ['Irán o norte de África', 'Irã ou norte da África'],
  'European hunter-gatherers': ['Cazadores-recolectores europeos', 'Caçadores-coletores europeus'],
  'First European farmers': ['Primeros agricultores europeos', 'Primeiros agricultores europeus'],
  'Steppe herders': ['Pastores de la estepa', 'Pastores da estepe'],

  // Populations
  'Adygei': ['Adigué', 'Adigue'],
  'African Caribbean, Barbados': ['Afrocaribeños, Barbados', 'Afro-caribenhos, Barbados'],
  'African ancestry, Southwest US': ['Ancestría africana, suroeste de EE. UU.', 'Ancestralidade africana, sudoeste dos EUA'],
  'Africans enslaved in the colonial period': ['Africanos esclavizados en el período colonial', 'Africanos escravizados no período colonial'],
  'Balochi': ['Baluchi', 'Balúchi'],
  'Bantu Kenya': ['Bantú, Kenia', 'Bantu, Quênia'],
  'Bantu South Africa': ['Bantú, Sudáfrica', 'Bantu, África do Sul'],
  'Basque': ['Vascos', 'Bascos'],
  'Bedouin': ['Beduinos', 'Beduínos'],
  'Bengali, Bangladesh': ['Bengalíes, Bangladés', 'Bengalis, Bangladesh'],
  'Bergamo Italian': ['Italianos de Bérgamo', 'Italianos de Bérgamo'],
  'British, England and Scotland': ['Británicos, Inglaterra y Escocia', 'Britânicos, Inglaterra e Escócia'],
  'Cambodian': ['Camboyanos', 'Cambojanos'],
  'Ceramic Age, Caribbean': ['Edad Cerámica, Caribe', 'Idade da Cerâmica, Caribe'],
  'Colombian': ['Colombianos', 'Colombianos'],
  'Colombian, Medellín': ['Colombianos, Medellín', 'Colombianos, Medellín'],
  'Druze': ['Drusos', 'Drusos'],
  'Early farmers, Anatolia': ['Primeros agricultores, Anatolia', 'Primeiros agricultores, Anatólia'],
  'Early farmers, Iran': ['Primeros agricultores, Irán', 'Primeiros agricultores, Irã'],
  'Finnish, Finland': ['Finlandeses, Finlandia', 'Finlandeses, Finlândia'],
  'French': ['Franceses', 'Franceses'],
  'Guanche, Canary Islands': ['Guanches, islas Canarias', 'Guanches, Ilhas Canárias'],
  'Han Chinese, Beijing': ['Chinos han, Pekín', 'Chineses han, Pequim'],
  'Iberian, Spain': ['Ibéricos, España', 'Ibéricos, Espanha'],
  'Iberomaurusian, Morocco': ['Iberomaurusienses, Marruecos', 'Iberomaurusianos, Marrocos'],
  'Indian Telugu, UK': ['Telugu de la India, Reino Unido', 'Telugu da Índia, Reino Unido'],
  'Iron Age Iberia': ['Iberia de la Edad del Hierro', 'Ibéria da Idade do Ferro'],
  'Japanese': ['Japoneses', 'Japoneses'],
  'Japanese, Tokyo': ['Japoneses, Tokio', 'Japoneses, Tóquio'],
  'Kinh, Vietnam': ['Kinh, Vietnam', 'Kinh, Vietnã'],
  'Laramate, Peru': ['Laramate, Perú', 'Laramate, Peru'],
  'Late Roman Portugal': ['Portugal romano tardío', 'Portugal romano tardio'],
  'Luhya, Kenya': ['Luhya, Kenia', 'Luhya, Quênia'],
  'Mandinka, The Gambia': ['Mandinka, Gambia', 'Mandinka, Gâmbia'],
  'Mende, Sierra Leone': ['Mende, Sierra Leona', 'Mende, Serra Leoa'],
  'Mexican ancestry, Los Angeles': ['Ancestría mexicana, Los Ángeles', 'Ancestralidade mexicana, Los Angeles'],
  'Mongolian': ['Mongoles', 'Mongóis'],
  'Mozabite': ['Mozabitas', 'Mozabitas'],
  'Northern Han': ['Han del norte', 'Han do norte'],
  'Northern and Western European ancestry, Utah': ['Ancestría del norte y oeste de Europa, Utah', 'Ancestralidade do norte e oeste da Europa, Utah'],
  'Orcadian': ['Habitantes de las Orcadas', 'Habitantes das Órcades'],
  'Palestinian': ['Palestinos', 'Palestinos'],
  'Papuan Highlands': ['Papúes de las tierras altas', 'Papuas das terras altas'],
  'Papuan Sepik': ['Papúes del Sepik', 'Papuas do Sepik'],
  'Peruvian, Lima': ['Peruanos, Lima', 'Peruanos, Lima'],
  'Puerto Rican, Puerto Rico': ['Puertorriqueños, Puerto Rico', 'Porto-riquenhos, Porto Rico'],
  'Russian': ['Rusos', 'Russos'],
  'Sambaqui people, Brazil': ['Pueblo de los sambaquis, Brasil', 'Povo dos sambaquis, Brasil'],
  'Sardinian': ['Sardos', 'Sardos'],
  'Southern Han Chinese': ['Chinos han del sur', 'Chineses han do sul'],
  'Sri Lankan Tamil, UK': ['Tamiles de Sri Lanka, Reino Unido', 'Tâmeis do Sri Lanka, Reino Unido'],
  'Tuscan': ['Toscanos', 'Toscanos'],
  'Tuscan, Italy': ['Toscanos, Italia', 'Toscanos, Itália'],
  'Uygur': ['Uigures', 'Uigures'],
  'Western hunter-gatherers': ['Cazadores-recolectores occidentales', 'Caçadores-coletores ocidentais'],
  'Yakut': ['Yakutos', 'Iacutos'],
  'Yamnaya, Russian steppe': ['Yamnaya, estepa rusa', 'Yamnaya, estepe russa'],
};
function tr(text, ...values) {
  const found = lang !== 'en' && TEXTS[text];
  return (found ? found[lang === 'es' ? 0 : 1] : text).replace(/\{(\d)\}/g, (_, i) => num(values[i]));
}
// Numbers, or text with decimals such as "p = 0.65", with a decimal comma where the language uses one
const num = value => lang === 'en' ? value : String(value).replace(/(\d)\.(\d)/g, '$1,$2');
const separators = lang === 'en' ? '.,' : ',.';
function translateData(value) {
  if (lang === 'en') return value;
  if (typeof value === 'string') {
    const axis = value.match(/^Axis (\d) \((\d+)% of the first 10\)$/);
    return axis ? tr('Axis {0} ({1}% of the first 10)', axis[1], axis[2]) : tr(value);
  }
  if (Array.isArray(value)) return value.map(translateData);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === 'p' ? num(v) : translateData(v)]));
  return value;
}
document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
if (lang !== 'en') {
  document.title = tr(document.title);
  document.querySelector('h1').textContent = tr(document.querySelector('h1').textContent);
  const plotBox = document.getElementById('plot');
  plotBox.setAttribute('aria-label', tr(plotBox.getAttribute('aria-label')));
}
