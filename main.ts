F=require('fs'),{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:B='/output'}=process.env,i=F.readdirSync(A)[0]
F.writeFileSync(B+'/'+i.slice(0,-2)+'out',(F.readFileSync(A+'/'+i)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
