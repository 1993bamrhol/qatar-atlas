export const CINEMATIC_SCENES=[
  {id:"qatar",en:"Qatar",ar:"قطر"},
  {id:"infrastructure",en:"Infrastructure",ar:"البنية التحتية"},
  {id:"energy",en:"Energy",ar:"الطاقة"},
  {id:"development",en:"Development",ar:"التنمية"},
  {id:"knowledge",en:"Connected knowledge",ar:"المعرفة المترابطة"}
] as const;
export const SCENE_INTERVAL_MS=6000;
export function stepScene(index:number,delta:-1|1){
  return (index+delta+CINEMATIC_SCENES.length)%CINEMATIC_SCENES.length;
}
