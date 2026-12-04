// SYNTHETIC EXAMPLES ONLY. Replace with measured results and provenance after running experiments.
const experiments={
 context:{labels:[0,5,10,15,20,25,30],series:[['Full history',[800,2400,4600,6700,9000,11200,13600]],['Compacted',[800,2400,4600,2900,5200,3100,4800]]]},
 chess:[['DeepSeek / board',25],['DeepSeek / legal',5],['GPT-OSS / board',20],['GPT-OSS / legal',3]],
 mcc:[['Execution',.83,.91],['Data',.42,.73],['Chart',.50,.75],['Readability',.35,.62],['Macro',.525,.7525]],
 ood:[['Before iteration',.48],['Final',.63]],
 learning:{labels:[0,10,20,30,40,50],series:[['REINFORCE',[.22,.29,.40,.46,.51,.56]],['GRPO G=8',[.22,.39,.54,.68,.76,.81]],['Async G=8',[.22,.36,.52,.65,.73,.78]]]},
 ablation:[['REINFORCE G=1',56],['GRPO G=2',66],['GRPO G=8',81],['Async G=8',78]],
 runtime:[['Sync',42],['Async',28]], correction:[['PPO correction',76],['No correction',59]],
 textcraft:[['Base','Medium',.35,.65],['LoRA','Medium',.58,.84],['Base','Hard',.18,.43],['LoRA','Hard',.33,.66]]};
