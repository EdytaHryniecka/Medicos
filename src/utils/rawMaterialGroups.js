const RAW_MATERIAL_GROUPS = [
  "Emolienty",
  "Humektanty",
  "Emulgatory i koemulgatory",
  "Solubilizatory",
  "Surfaktanty myjące i pianotwórcze",
  "Modyfikatory reologii i konsystencji",
  "Składniki kondycjonujące",
  "Składniki filmotwórcze i utrwalające",
  "Składniki aktywne",
  "Antyoksydanty",
  "Konserwanty i wsparcie konserwacji",
  "Składniki dezodorujące i antyperspiracyjne",
  "Filtry UV",
  "Pigmenty i barwniki",
  "Modyfikatory sensoryczne i optyczne",
  "Składniki złuszczające",
  "Środki zwilżające i dyspergujące",
  "Chelatory",
  "Regulatory pH i bufory",
  "Rozpuszczalniki i nośniki",
  "Składniki zapachowe",
]

const normalizeGroups = groups => {
  const selected = new Set(
    (Array.isArray(groups) ? groups : []).map(group => (group || "").trim())
  )
  return RAW_MATERIAL_GROUPS.filter(group => selected.has(group))
}

module.exports = { RAW_MATERIAL_GROUPS, normalizeGroups }
