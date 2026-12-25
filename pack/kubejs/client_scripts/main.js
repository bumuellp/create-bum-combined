const CREATE_PROPULSION_HIDDEN_ITEMS = [
  'createpropulsion:solid_burner',
  'createpropulsion:liquid_burner',
  'createpropulsion:stirling_engine',
  'createpropulsion:platinum_ore',
  'createpropulsion:deepslate_platinum_ore',
  'createpropulsion:platinum_block',
  'createpropulsion:raw_platinum_block',
  'createpropulsion:platinum_casing',
  'createpropulsion:platinum_fluid_tank',
  'createpropulsion:platinum_fluid_vessel',
  'createpropulsion:coral_generator',
  'createpropulsion:platinum_ingot',
  'createpropulsion:platinum_nugget',
  'createpropulsion:platinum_sheet',
  'createpropulsion:raw_platinum',
  'create:crushed_raw_platinum',
  'createpropulsion:ion_thruster',
  'createpropulsion:vector_thruster',
  'createpropulsion:coral_bucket',
  'createpropulsion:pine_resin',
  'createpropulsion:cable',
  'createpropulsion:cable_relay',
  'createpropulsion:turpentine_bucket'
]

const CREATE_PROPULSION_HIDDEN_FLUIDS = [
  'createpropulsion:coral',
  'createpropulsion:turpentine'
]

RecipeViewerEvents.removeEntries('item', event => {
  CREATE_PROPULSION_HIDDEN_ITEMS.forEach(id => event.remove(id))
})

RecipeViewerEvents.removeEntriesCompletely('item', event => {
  CREATE_PROPULSION_HIDDEN_ITEMS.forEach(id => event.remove(id))
})

RecipeViewerEvents.removeEntries('fluid', event => {
  CREATE_PROPULSION_HIDDEN_FLUIDS.forEach(id => event.remove(id))
})

RecipeViewerEvents.removeEntriesCompletely('fluid', event => {
  CREATE_PROPULSION_HIDDEN_FLUIDS.forEach(id => event.remove(id))
})

// The installed Radar build explicitly labels this legacy item as deprecated.
// Keep its registry ID for existing saves, but do not advertise it as survival progression.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  event.remove('create_radar:guided_fuze')
})

// Explain the supported survival path without introducing a new electricity system.
RecipeViewerEvents.addInformation('item', event => {
  event.add('createpropulsion:solid_fuel_thruster', [
    'Combined uses fuel-powered propulsion. This thruster runs on supported solid fuels.',
    'Ion and electric vector thrusters are excluded from survival because the pack has no FE supply.'
  ])
  event.add('createpropulsion:thruster', [
    'The liquid-fuel propulsion path is available in Combined. Consult the thruster fuel recipes and Ponder guide.',
    'Use the Liquid Vector Thruster when you need fuel-powered thrust vectoring.'
  ])
})
