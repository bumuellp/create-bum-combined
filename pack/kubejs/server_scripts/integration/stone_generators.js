// Make obsidian more expensive than Create: Easy Stone Generators does, as in Create Combined.
ServerEvents.recipes(event => {
  event.remove({ id: 'create_generators:generator_obsidian' })
  event.remove({ id: 'create_generators:generator_obsidian_8x' })

  event.recipes.create.mixing('minecraft:obsidian', [
    Fluid.of('minecraft:water', 500),
    Fluid.of('minecraft:lava', 500)
  ]).heated().id('kubejs:stone_generators/obsidian')

  event.recipes.create.compacting('2x minecraft:obsidian', [
    Fluid.of('minecraft:water', 1000),
    Fluid.of('minecraft:lava', 1000)
  ]).superheated().id('kubejs:stone_generators/obsidian_compacting')
})
