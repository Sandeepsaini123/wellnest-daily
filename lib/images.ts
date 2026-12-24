// Central image config. `file` lives in /public/images. Swap .svg for a real .jpg here to upgrade any image.
export type Img={src:string;alt:string};
const i=(file:string,alt:string):Img=>({src:`/images/${file}`,alt});
export const images:Record<string,Img>={
"hero-home":i("hero-home.jpg","A person at a table with fresh vegetables and a glass of water, representing everyday wellness"),
"synogut-product":i("synogut-product.png","SynoGut dietary supplement bottle"),
"gut-hero":i("gut-hero.jpeg","Colorful bowl of fresh vegetables and whole foods for everyday digestion"),
"gut-fiber":i("fiber-rich-foods.svg","Balanced plate showing vegetables, grains and fiber-rich foods"),
"gut-hydration":i("gut-hydration-glass.svg","Glass of water with citrus slices and mint for daily hydration"),
"gut-walk":i("walking-after-meals.svg","Person walking along a green park path after a meal"),
"weight-hero":i("weight-hero.jpg","Refreshing green detox smoothie with lemon and mint for a healthy morning routine"),
"weight-fruit":i("fruit-infused-water.svg","Fruit-infused water with berries and citrus in a clear glass"),
"weight-smoothie":i("green-smoothie.svg","Green smoothie in a glass with a straw beside fresh fruit"),
"weight-plate":i("balanced-meal-weight.svg","Balanced plate divided into vegetables, protein and whole grains"),
"ear-hero":i("ear-hero.jpg","Person gently touching their ear, representing everyday ear wellness and care"),
"ear-care":i("safe-ear-hygiene.svg","Clean towel and soft cloth for gentle outer-ear hygiene"),
"ear-hearing":i("hearing-wellness.svg","Ear outline with sound waves representing healthy hearing"),
"teeth-hero":i("teeth-hero.jpg","Toothbrush and toothpaste on a clean bathroom counter for daily oral care"),
"teeth-food":i("stain-foods-drinks.svg","Coffee cup and dark berries, foods and drinks that can stain teeth"),
"teeth-smile":i("healthy-smile.svg","Bright, healthy tooth illustrating a confident smile"),
"sugar-hero":i("blood-hero.jpg","Balanced plate with grilled protein, vegetables and whole grains for blood sugar support"),
"sugar-walk":i("blood-sugar-walk.svg","Person taking a walk on a park path for gentle daily movement"),
"sugar-fiber":i("blood-sugar-fiber-foods.svg","Bowl of vegetables and fiber-rich foods for balanced meals"),
"nail-hero":i("nail-hero.webp","Well-groomed healthy feet and toenails on a soft white towel for nail care"),
"nail-care":i("nail-care-tools.svg","Nail clippers and file laid out for safe, clean nail care"),
"nail-feet":i("healthy-feet.svg","Fresh clean sock and towel for keeping feet dry and healthy")};
export const galleries:Record<string,string[]>={
"gut-health":["gut-fiber","gut-hydration","gut-walk"],"weight-loss":["weight-fruit","weight-smoothie","weight-plate"],"ear-health":["ear-care","ear-hearing"],
"teeth-whitening":["teeth-food","teeth-smile"],"blood-sugar":["sugar-fiber","sugar-walk"],"nail-fungus":["nail-care","nail-feet"]};
