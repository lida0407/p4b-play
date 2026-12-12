// A space-separated list means the player can work on those ingredients
// in either order. The dish itself is available for mixing and serving.
const cookActions={
 wash:['Wash','myć'],cut:['Slice','kroić'],peel:['Peel','obierać'],add:['Add','dodawać'],
 pour:['Pour','wlewać'],mix:['Mix','mieszać'],serve:['Serve','podawać'],spread:['Spread','smarować'],
 squeeze:['Squeeze','wyciskać'],grate:['Grate','ścierać'],crush:['Crush','kruszyć']
};
const recipeBook=[
 ['Sałatka owocowa','Fruit salad','bowl','apple pear banana yogurt',[
  ['wash','apple pear','Umyj jabłko i gruszkę.','Wash the apple and pear.','Umyj asks one person to wash something. Jabłko stays the same and gruszka becomes gruszkę.'],
  ['cut','apple pear','Pokrój oba owoce.','Slice both fruits.','Pokrój means cut into pieces. Oba owoce refers to the apple and pear you just washed.'],
  ['cut','banana','Pokrój banana.','Slice the banana.','Banan becomes banana when it is the thing you slice.'],
  ['add','yogurt','Dodaj jogurt.','Add the yogurt.','Dodaj means add. Jogurt keeps the same form after this verb.'],
  ['mix','dish','Wymieszaj sałatkę.','Mix the salad.','Wymieszaj asks you to mix everything together. Sałatka becomes sałatkę.']
 ]],
 ['Kanapka z serem','Cheese sandwich','bread','bread butter cheese tomato',[
  ['spread','butter','Posmaruj chleb masłem.','Spread butter on the bread.','Masłem tells you what to spread. The dictionary form is masło.'],
  ['add','cheese','Połóż ser na chlebie.','Put the cheese on the bread.','Połóż means put something down. Na chlebie describes where the cheese goes.'],
  ['wash','tomato','Umyj pomidor.','Wash the tomato.','Pomidor is masculine. After umyj you can also hear pomidora in everyday Polish.'],
  ['cut','tomato','Pokrój pomidor w plasterki.','Slice the tomato into rounds.','W plasterki describes the shape of the pieces. Plasterek is one slice.'],
  ['serve','dish','Podaj kanapkę.','Serve the sandwich.','Podaj can mean hand over or serve. Kanapka becomes kanapkę.']
 ]],
 ['Lemoniada','Fresh lemonade','jug','lemon water honey mint',[
  ['wash','lemon mint','Umyj cytrynę i miętę.','Wash the lemon and mint.','Both nouns are feminine. Cytryna and mięta change their final -a to -ę here.'],
  ['squeeze','lemon','Wyciśnij sok z cytryny.','Squeeze the juice from the lemon.','Wyciśnij means squeeze out. Z cytryny names the source of the juice.'],
  ['pour','water','Wlej wodę do dzbanka.','Pour water into the jug.','Wlej tells you to pour something in. Do dzbanka means into the jug.'],
  ['add','honey mint','Dodaj miód i miętę.','Add the honey and mint.','Miód keeps its form while mięta becomes miętę. I joins the ingredients.'],
  ['mix','dish','Wymieszaj lemoniadę.','Stir the lemonade.','Lemoniada becomes lemoniadę after wymieszaj. Use the jug for this step.']
 ]],
 ['Mizeria','Cucumber salad','bowl','cucumber cream salt sugar',[
  ['wash','cucumber','Umyj ogórek.','Wash the cucumber.','Ogórek is cucumber. Umyj is the instruction to wash it.'],
  ['peel','cucumber','Obierz ogórek.','Peel the cucumber.','Obierz means remove the peel. The dictionary form for a completed action is obrać.'],
  ['cut','cucumber','Pokrój ogórek w cienkie plasterki.','Slice the cucumber thinly.','Cienkie describes the plural plasterki. Cienki plasterek is one thin slice.'],
  ['add','cream salt','Dodaj śmietanę i sól.','Add the cream and salt.','Śmietana becomes śmietanę. Sól is feminine but keeps its form here.'],
  ['mix','dish','Wymieszaj mizerię.','Mix the cucumber salad.','Mizeria is a Polish cucumber salad. In this instruction it becomes mizerię.']
 ]],
 ['Deser w szklance','Yogurt parfait','glass','strawberry cookie yogurt chocolate',[
  ['wash','strawberry','Umyj truskawki.','Wash the strawberries.','One strawberry is truskawka. Truskawki is plural here.'],
  ['crush','cookie','Pokrusz ciastka.','Crush the biscuits.','Pokrusz asks you to make crumbs. Ciastka is the plural of ciastko.'],
  ['add','yogurt','Dodaj jogurt do ciastek.','Add the yogurt to the biscuits.','After do the plural ciastka changes to ciastek.'],
  ['cut','strawberry','Pokrój truskawki.','Slice the strawberries.','Pokrój means cut into pieces. The plural truskawki stays the same here.'],
  ['grate','chocolate','Zetrzyj czekoladę na deser.','Grate the chocolate over the dessert.','Zetrzyj comes from zetrzeć. Czekolada becomes czekoladę.']
 ]],
 ['Surówka','Carrot and apple slaw','bowl','carrot apple lemon honey',[
  ['wash','carrot apple','Umyj marchewkę i jabłko.','Wash the carrot and apple.','Marchewka becomes marchewkę. Jabłko keeps its neuter ending.'],
  ['peel','carrot apple','Obierz jabłko i marchewkę.','Peel the apple and carrot.','Obierz applies to both ingredients. I means and.'],
  ['grate','carrot apple','Zetrzyj oba składniki.','Grate both ingredients.','Oba składniki means both ingredients. The singular is składnik.'],
  ['squeeze','lemon','Wyciśnij trochę soku z cytryny.','Squeeze out a little lemon juice.','Trochę means a little. Sok becomes soku after this quantity word.'],
  ['add','honey','Dodaj łyżeczkę miodu.','Add a teaspoon of honey.','Łyżeczka is a teaspoon. Miód becomes miodu after the measure.']
 ]],
 ['Herbata z cytryną','Lemon tea','cup','tea lemon honey sugar',[
  ['pour','tea','Nalej herbaty do filiżanki.','Pour some tea into the cup.','Herbaty means some tea. Do filiżanki gives the destination.'],
  ['wash','lemon','Umyj cytrynę.','Wash the lemon.','Cytrynę is the form of cytryna used for what you wash.'],
  ['cut','lemon','Odetnij plasterek cytryny.','Cut a slice of lemon.','Odetnij means cut off. A slice of lemon is plasterek cytryny.'],
  ['add','honey','Zamiast cukru dodaj miód.','Add honey instead of sugar.','Zamiast means instead of. Cukier becomes cukru after zamiast.'],
  ['mix','dish','Zamieszaj herbatę łyżeczką.','Stir the tea with a teaspoon.','Łyżeczką tells you what to stir with. Zamieszaj asks for a stir.']
 ]],
 ['Bułka z warzywami','A garden roll','roll','roll butter tomato cucumber',[
  ['cut','roll','Przekrój bułkę na pół.','Cut the roll in half.','Przekrój means cut through. Na pół asks for two halves.'],
  ['spread','butter','Posmaruj obie połówki masłem.','Spread butter on both halves.','Obie goes with the feminine połówki. Masłem describes what to spread.'],
  ['wash','tomato cucumber','Opłucz pomidor i ogórek.','Rinse the tomato and cucumber.','Opłucz is a quick rinse. The instruction applies to both vegetables.'],
  ['cut','tomato cucumber','Pokrój warzywa w plasterki.','Slice the vegetables into rounds.','Warzywa means vegetables. Here it refers to the tomato and cucumber.'],
  ['serve','dish','Podaj bułkę z warzywami.','Serve the roll with vegetables.','Z warzywami means with vegetables. The plural takes -ami here.']
 ]],
 ['Sok owocowy','Citrus cooler','jug','orange lemon water mint',[
  ['wash','orange lemon','Najpierw umyj pomarańczę i cytrynę.','First wash the orange and lemon.','Najpierw means first. Both fruit names change their ending to -ę.'],
  ['squeeze','orange lemon','Wyciśnij sok z obu owoców.','Squeeze the juice from both fruits.','Z obu owoców uses the genitive plural. Obu means both here.'],
  ['pour','water','Dolej trochę wody.','Pour in a little water.','Dolej means add more liquid. Trochę wody means a little water.'],
  ['add','mint','Wrzuć kilka listków mięty.','Add a few mint leaves.','Wrzuć means drop in. Kilka takes the genitive plural listków.'],
  ['serve','dish','Podaj sok w dzbanku.','Serve the juice in the jug.','W dzbanku describes where the juice is. Compare do dzbanka, into the jug.']
 ]],
 ['Deser Felka','Felek’s special','glass','banana strawberry chocolate yogurt',[
  ['peel','banana','Najpierw obierz banana.','First peel the banana.','Obierz comes from obrać. Banana is the object form of banan here.'],
  ['wash','strawberry','Teraz opłucz truskawki.','Now rinse the strawberries.','Teraz marks the next step. Opłucz asks you to rinse something.'],
  ['cut','banana strawberry','Pokrój banana i truskawki.','Slice the banana and strawberries.','One instruction applies to a singular noun, banana, and a plural noun, truskawki.'],
  ['add','yogurt','Na owoce nałóż jogurt.','Spoon the yogurt onto the fruit.','Nałóż means put a portion on top. Na owoce tells you where to put it.'],
  ['grate','chocolate','Na koniec zetrzyj trochę czekolady.','Finally, grate a little chocolate.','Na koniec means finally. Trochę takes the genitive, so czekolada becomes czekolady.']
 ]]
];
function makeRecipes(){
  return recipeBook.map(([pl,title,vessel,pantry,steps],n)=>{
    const clues=steps.map(([verb,items,pl,en,why],j)=>{
      const targets=items.split(' ');
      const tools=Object.keys(cookActions).filter(id=>id!==verb);
      const start=(n+3*j)%tools.length;
      const toolsHere=[verb,...[0,3,7].map(d=>tools[(start+d)%tools.length])];
      const result=cookActions[verb][0]+' · '+targets.map(id=>id==='dish'?title:id).join(' + ');
      return {pl,en,why,verb,items:targets,tools:toolsHere,answer:verb,result,mode:'kitchen',kind:'Felek’s Kitchen',word:false};
    });
    return {art:'kitchen',pl,title,vessel,pantry:pantry.split(' '),clues,shift:'kitchen',pack:'cook-'+(n+1)};
  });
}
