/* Mathematics stimuli v4.2.1
   Original data displays and geometry diagrams for the quiz and report.
   Coordinates start at the top left. Dimensions in diagrams are schematic. */
globalThis.ls3MathFigures = (() => {
  const width = 320;
  const ink = '#182837';
  const blue = '#22678b';
  const pale = '#eaf3f8';
  const grid = '#cbd9e3';
  const amber = '#ab5524';
  const teal = '#16847f';
  const white = '#ffffff';
  const palette = [blue,amber,teal,'#786290'];
  const point = (x,y,r,angle)=>[x+r*Math.cos(angle),y+r*Math.sin(angle)];

  function figure(height, description, draw) {
    return {width,height,description,draw};
  }

  function arc(x,y,r,start,end,steps=24) {
    return Array.from({length:steps+1},(_,i)=>point(x,y,r,start+(end-start)*i/steps));
  }

  function outline(path, points, fill = pale) {
    path(points,{stroke:blue,weight:1.8,fill,closed:true});
  }

  function table(title, headings, rows, note = '') {
    const description = title + '. ' + rows.map(row=>
      row.map((value,i)=>headings[i]+': '+value).join(', ')).join('; ') + '.' + (note?' '+note:'');
    return figure(66+27*rows.length+(note?19:0),description,({box,label})=>{
      label(title,14,24,16,true);
      [headings,...rows].forEach((row,i)=>{
        const y=33+27*i;
        box(13,y,294,26,i===0?blue:i%2?pale:'#f5f8fb');
        row.forEach((value,j)=>label(value,j===0?23:178,y+17,13,i===0,i===0?white:ink));
      });
      if(note)label(note,14,52+27*(rows.length+1),12);
    });
  }

  function pie(title, rows, note = '') {
    const description=title+'. '+rows.map(([name,,shown])=>name+(shown?', '+shown:'')).join('; ')+'.'+(note?' '+note:'');
    const height=note?177:154;
    return figure(height,description,({box,label,path})=>{
      label(title,14,23,16,true);
      let start=-Math.PI/2;
      rows.forEach(([name,fraction,shown],i)=>{
        const end=start+fraction*Math.PI*2;
        const color=shown?palette[i]:'#aebdca';
        path([[75,91],...arc(75,91,51,start,end,Math.ceil(fraction*96))],
          {fill:color,stroke:white,weight:1.4,closed:true});
        start=end;
        const y=46+i*25;
        box(142,y,12,12,color);
        label(name,161,y+11,12);
        if(shown)label(shown,267,y+11,12,true);
      });
      if(note)label(note,14,164,12);
    });
  }

  function plot(title, units, rows, maximum, interval, line = false, group = false) {
    const description=title+'. '+rows.map(([name,value])=>name+': '+value+' '+units).join('; ')+'.';
    const height=group?212:185;
    return figure(height,description,({box,label,path})=>{
      const left=42, right=300, top=50, bottom=151;
      const scale=value=>bottom-(bottom-top)*value/maximum;
      const xAt=i=>group?128+i*80:left+(right-left)*(i+0.5)/rows.length;
      label(title,14,23,16,true);
      label(units,14,41,11);
      for(let value=0;value<=maximum;value+=interval){
        const y=scale(value);
        path([[left,y],[right,y]],{stroke:value===0?ink:grid,weight:value===0?1.2:0.7});
        label(String(value),value<10?26:20,y+4,10);
      }
      if(line)path(rows.map(([,value],i)=>[xAt(i),scale(value)]),{stroke:blue,weight:2.2});
      rows.forEach(([name,value],i)=>{
        const x=xAt(i), y=scale(value);
        if(line)path(arc(x,y,3.4,0,Math.PI*2),{fill:blue,closed:true});
        else box(x-17,y,34,bottom-y,group?palette[i]:blue);
        label(String(value),x-6,y-6,11,true);
        if(!group)label(name,x-name.length*2.7,169,11);
      });
      if(group){
        label('Recyclables',137,169,11);
        rows.forEach(([name],i)=>{
          box(110+i*79,183,12,12,palette[i]);
          label(name,127+i*79,194,12);
        });
      }
    });
  }

  function circleDiagram(description, segment, value='', context='') {
    return figure(148,description,({label,path})=>{
      const x=151,y=68,r=50;
      outline(path,arc(x,y,r,0,Math.PI*2,70));
      if(context.startsWith('Clock')){
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6;
          path([point(x,y,42,a),point(x,y,48,a)],{stroke:ink,weight:2});
        }
      }
      const x1=segment==='diameter'?x-r:x;
      path([[x1,y],[x+r,y]],{stroke:amber,weight:3});
      path(arc(x,y,3,0,Math.PI*2),{fill:ink,closed:true});
      if(value)label(value,segment==='diameter'?132:158,58,13,true);
      if(context)label(context,16,137,12);
    });
  }

  function prism(description, length, depth, height, {single = '', caption = '', dimensions = true} = {}) {
    return figure(155,description,({label,path})=>{
      const x=61,y=48;
      const unit=length===depth&&depth===height?11:9;
      const w=length*unit,h=height*unit,dx=depth*unit*0.58,dy=depth*unit*0.42;
      outline(path,[[x,y],[x+dx,y-dy],[x+w+dx,y-dy],[x+w,y]],'#d4e9f4');
      outline(path,[[x+w,y],[x+w+dx,y-dy],[x+w+dx,y+h-dy],[x+w,y+h]],'#a9cfdf');
      outline(path,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
      if(single)label(single,x+w/2-13,y+h+18,12,true);
      if(!single&&dimensions){
        label(length+' cm',x+w/2-15,y+h+17,12,true);
        label(depth+' cm',x+w+dx+5,y-dy+9,12,true);
        label(height+' cm',x-32,y+h/2+4,12,true);
      }
      if(caption)label(caption,15,146,11);
    });
  }

  function rightMark(path,x,y,horizontal=1,vertical=1) {
    path([[x,y+9*vertical],[x+9*horizontal,y+9*vertical],[x+9*horizontal,y]],{stroke:ink,weight:1.1});
  }

  function rhombus(description, side='') {
    return figure(143,description,({label,path})=>{
      const shape=[[48,112],[158,112],[213,17],[103,17]];
      outline(path,shape);
      shape.forEach(([x,y],i)=>{
        const [nx,ny]=shape[(i+1)%shape.length];
        const mx=(x+nx)/2,my=(y+ny)/2;
        const dx=(ny-y)/22,dy=(x-nx)/22;
        path([[mx-dx,my-dy],[mx+dx,my+dy]],{stroke:ink,weight:1.6});
      });
      if(side)label(side,78,133,13,true);
    });
  }

  // Use the same drawing commands for responsive SVG and offline PDF.
  function everydayMath(){
    const gold='#f6bc4a', leaf='#317954', red='#ae3740', sand='#fff1d1', aqua='#9bdce7';
    const oval=(g,x,y,w,h,color)=>g.path(arc(0,0,1,0,2*Math.PI,32).map(([a,b])=>[x+w*a,y+h*b]),{closed:true,fill:color});
    const line=(g,points,stroke=ink,weight=2)=>g.path(points,{stroke,weight});
    const poly=(g,points,fill)=>g.path(points,{closed:true,fill});
    const descriptions={
      "2": "A cloth measurement is 7/20 meter.",
      "4": "For a vegetable dish, Ana uses 1/2 cup of carrots and 1/3 cup of peas.",
      "6": "A price tag shows ₱24.75 for a notebook.",
      "7": "A digital thermometer reads 36.7286 degrees Celsius.",
      "9": "A community cook fills a pot using six identical coconut-shell scoops. Each scoop holds about 250 mL.",
      "16": "A carpenter needs to draw a circle of radius 4 cm on a plan.",
      "23": "A bag priced at ₱800 is discounted by 15%.",
      "27": "A worker walks 3.2 kilometers to the learning center.",
      "29": "Lina used 2/7 meter of ribbon on Monday and 3/7 meter on Tuesday.",
      "30": "A learner records this sequence of donated books: 6, 11, 16, 21, 26.",
      "31": "In a group of 80 learners, 25% chose gardening as a skill course.",
      "32": "A water container holds 2.5 liters of drinking water.",
      "33": "A farmer uses a 300-mL gourd scoop to measure grain. It takes nine full scoops to fill a container.",
      "34": "A fair coin can land on heads or tails.",
      "39": "A container holds 0.625 liter of juice.",
      "41": "A tailor has 3 5/8 meters of cloth and uses 1 2/8 meters.",
      "42": "A recipe needs 3/4 cup of flour. Mila prepares only 2/3 of the recipe.",
      "46": "A learner must measure an angle of 65 degrees accurately.",
      "51": "A bottle contains 5.000 liters of water. A family uses 1.875 liters.",
      "53": "A farmer uses 2/3 of a field for vegetables. Half of the vegetable area is planted with pechay.",
      "55": "A food label shows 0.35 as the portion of a daily limit.",
      "57": "A 7.56-liter supply of cooking oil is divided equally into 6 containers.",
      "58": "A fruit seller weighs three baskets: 2.405 kg, 2.450 kg, and 2.045 kg.",
      "61": "A standard die has outcomes 1, 2, 3, 4, 5 and 6, each equally likely.",
      "62": "Three jars contain 0.506 L, 0.560 L, and 0.056 L of syrup.",
      "65": "A bag contains only red marbles. A learner draws one marble without looking.",
      "68": "A water container holds 2 1/4 liters. A family used 5/6 liter from it.",
      "71": "A 3/4-kilogram bag of rice is divided into portions of 1/8 kilogram each.",
      "74": "A baker has 3 1/2 kilograms of flour and packs it into bags of 1/4 kilogram. Four bags are donated.",
      "79": "A learner completed 3/5 of a practice activity.",
      "80": "A science class measures liquid volume at 12.4352 mL.",
      "81": "A delivery contains 5 bags of rice, each weighing 2.4 kilograms."
    };
    const cards=[];
    function card(n,title,h,paint){
      cards.push([n,figure(h,descriptions[n],g=>{
        g.box(0,0,320,h,pale);
        g.box(0,0,320,33,ink);
        g.label(title,12,22,16,true,white);
        paint(g);
      })]);
    }
    function record(n,title,head,rows,note){
      cards.push([n,table(title,head,rows,note)]);
    }
    function strip(g,y,parts,count,caption,color=blue){
      const step=280/parts;
      g.label(caption,20,y-8,15,true);
      g.box(18,y-2,284,28,ink);
      for(let i=0;i<parts;i++)g.box(20+i*step,y,step-1,24,i<count?color:white);
    }
    card(2,'Cloth measurement',127,g=>{
      strip(g,72,20,7,'Cloth   7/20 meter');
      g.label('0',18,116,13);g.label('1 meter',248,116,13);
    });
    function cup(g,x,f,color){
      g.box(x,57,80,75,white);
      g.box(x,132-75*f,80,75*f,color);
      line(g,[[x,57],[x,132],[x+80,132],[x+80,57]]);
      line(g,[[x+80,70],[x+98,70],[x+98,109],[x+80,109]]);
      line(g,[[x,132-75*f],[x+18,132-75*f]]);
    }
    card(4,'Ana’s vegetable dish',170,g=>{
      cup(g,30,1/2,'#ec8938');cup(g,184,1/3,leaf);
      g.label('Carrots   1/2 cup',17,156,14,true);g.label('Peas   1/3 cup',177,156,14,true);
    });
    function price(n,sale){
      card(n,sale?'Bag sale':'School supplies',166,g=>{
        if(sale){
          line(g,[[42,93],[42,53],[83,53],[83,93]],blue,6);
          poly(g,[[26,76],[99,76],[110,145],[16,145]],teal);
          g.box(33,94,59,32,pale);
        }else{
          g.box(24,50,83,99,blue);g.box(40,70,56,22,white);
          for(let y=60;y<148;y+=13)g.box(17,y,15,4,ink);
        }
        poly(g,[[109,96],[138,51],[306,51],[306,146],[138,146]],sand);
        oval(g,132,97,5,5,ink);
        g.label(sale?'Original price':'Notebook',149,78,16,true);
        g.label(sale?'PHP 800':'PHP 24.75',149,109,24,true);
        if(sale)g.label('15% OFF',150,136,18,true,red);
      });
    }
    price(6,false);price(23,true);
    function display(n,title,reading,unit){
      card(n,title,139,g=>{
        g.box(15,46,290,79,blue);g.box(23,54,274,63,white);
        g.label(reading,36,98,32,true,ink);g.label(unit,190,95,16,true,blue);
      });
    }
    display(7,'Digital thermometer','36.7286','Celsius');
    display(80,'Liquid volume reading','12.4352','mL');
    record(8,'Rina’s market receipt',['Item','Amount (PHP)'],[['Rice','186.75'],['Vegetables','94.50'],['Cash available','500.00']]);
    function scoops(n,count){
      const grain=n===33;
      card(n,grain?'Gourd scoops of grain':'Coconut-shell scoops of water',185,g=>{
        for(let i=0;i<count;i++){
          const x=71+89*(i%3),y=54+Math.floor(i/3)*(grain?35:52);
          poly(g,[[x-26,y],[x+26,y],[x+19,y+15],[x+9,y+20],[x-9,y+20],[x-19,y+15]],amber);
          oval(g,x,y,26,7,grain?gold:aqua);
          if(grain)line(g,[[x+19,y+4],[x+36,y-7]],amber,6);
        }
        g.label(grain?'9 full scoops fill one container':'6 identical scoops fill one pot',20,155,15,true);
        g.label(grain?'Each scoop holds 300 mL.':'Each scoop holds about 250 mL.',20,176,14);
      });
    }
    scoops(9,6);scoops(33,9);
    record(11,'Meal packing',['Volunteers','Meal packs'],[['5','60'],['8','?']],'Same time and same rate per volunteer.');
    record(12,'Store purchase',['Beans','Amount'],[['Mass','2.4 kg'],['Price per kg','PHP 35.50']]);
    card(16,'Carpenter’s plan   /   Draw this circle',184,g=>{
      outline(g.path,arc(156,109,61,0,2*Math.PI,60),white);
      line(g,[[156,109],[217,109]],amber,3);oval(g,156,109,4,4,ink);
      g.label('4 cm',166,99,15,true);g.label('Sketch',12,171,12);
    });
    card(27,'Walking route',152,g=>{
      line(g,[[38,104],[94,104],[134,63],[179,63],[214,104],[279,104]],teal,6);
      for(const x of [38,279]){oval(g,x,104,10,10,ink);oval(g,x,104,5,5,white)}
      g.label('3.2 km',132,54,15,true);
      g.label('Start',17,135,14,true);g.label('Learning center',199,135,14,true);
    });
    record(28,'Used bottles collected',['Month','Bottles'],[['June','27,845'],['July','36,728']]);
    card(29,'Ribbon   /   One meter per strip',177,g=>{
      strip(g,68,7,2,'Lina used 2/7 m on Monday');strip(g,132,7,3,'Lina used 3/7 m on Tuesday',teal);
    });
    card(30,'Donated books   /   In order',115,g=>{
      [6,11,16,21,26].forEach((v,i)=>{
        const x=13+i*60;g.box(x,50,52,48,white);g.box(x,50,5,48,teal);
        g.label(String(v),x+17,81,20,true);
      });
    });
    card(31,'Skill course choices',134,g=>{
      g.label('80 learners in all',18,59,16,true);
      g.box(18,71,284,20,grid);g.box(18,71,71,20,blue);
      g.label('Gardening   25%',18,116,15,true,blue);
    });
    function bottle(g,x,y,w,h,color){
      g.box(x+w*.28,y,w*.44,h*.22,ink);
      g.box(x,y+h*.2,w,h*.8,blue);g.box(x+3,y+h*.2+3,w-6,h*.8-6,color);
    }
    for(const [n,title,amount] of [[32,'Drinking water','2.5 liters'],[39,'Juice','0.625 liter'],[51,'Water bottle','5.000 liters'],[68,'Water container','2 1/4 liters']]){
      card(n,title,156,g=>{
        bottle(g,39,46,66,98,n===39?gold:aqua);
        g.label(n===51||n===68?'At first':'Contents',129,69,15,true);
        g.label(amount,129,96,21,true);
        if(n===51||n===68)g.label(n===51?'Used   1.875 liters':'Used   5/6 liter',129,131,16,true,amber);
      });
    }
    card(34,'One toss of a fair coin',149,g=>{
      for(const x of [84,236]){
        oval(g,x,90,42,42,amber);oval(g,x,90,39,39,gold);oval(g,x,90,33,33,sand);
        g.label(x===84?'Heads':'Tails',x-22,96,15,true);
      }
    });
    record(37,'Truck arrivals',['Truck','Schedule'],[['Barangay','Every 6 days'],['Recycling','Every 8 days']],'Both trucks arrive today.');
    record(40,'Class schedule',['Session','Duration'],[['Barangay class','1 hr 35 min'],['Next activity','50 min']]);
    card(41,'Tailor’s cloth   /   Each strip is 1 m',172,g=>{
      for(const [y,num,title] of [[70,29,'Available   3 5/8 m'],[132,10,'Used   1 2/8 m']]){
        g.label(title,14,y-9,15,true);
        for(let j=0;j<Math.ceil(num/8);j++){
          const x=14+74*j;
          g.box(x,y,66,24,ink);
          for(let k=0;k<8;k++)g.box(x+2+k*8,y+2,7,20,8*j+k<num?(y===70?blue:teal):white);
        }
      }
    });
    card(42,'Mila’s recipe',168,g=>{
      cup(g,27,3/4,sand);g.label('Flour   3/4 cup',16,155,15,true);
      g.label('Full recipe',27,49,13,true);g.label('Mila makes',154,92,15,true);
      g.label('2/3 of the recipe',154,118,16,true,blue);
    });
    record(43,'Cooperative ledger',['Entry','Amount (PHP)'],[['Savings','125,600'],['Water system cost','48,975']]);
    card(46,'Angle to measure',171,g=>{
      const end=point(92,145,105,-65*Math.PI/180);
      line(g,[end,[92,145],[271,145]],blue,3);
      line(g,arc(92,145,40,-65*Math.PI/180,0),amber,2);
      g.label('65 degrees',143,117,15,true);
    });
    card(53,'Field plan',174,g=>{
      g.box(16,48,288,63,white);g.box(16,48,192,63,leaf);
      for(let x=16;x<=304;x+=96)g.box(x,48,2,63,ink);
      g.label('Vegetables',65,86,16,true,white);
      g.label('Vegetables cover 2/3 of the field.',14,137,15,true);
      g.label('Half of that area is for pechay.',14,159,15);
    });
    card(55,'Food package',156,g=>{
      g.box(22,43,276,102,gold);g.box(22,52,276,84,white);
      g.label('Portion of daily limit',38,79,18,true);
      g.box(38,87,241,4,ink);g.label('0.35',126,122,26,true);
    });
    card(57,'Cooking oil   /   Equal shares',165,g=>{
      g.label('7.56 liters of oil',87,62,18,true);
      for(let i=0;i<6;i++){
        const x=17+i*49;bottle(g,x,80,39,69,white);g.label('?',x+14,128,19,true);
      }
    });
    card(58,'Fruit baskets on the scale',151,g=>{
      ['2.405 kg','2.450 kg','2.045 kg'].forEach((value,i)=>{
        const x=56+i*104;
        for(const j of [-18,0,18])oval(g,x+j,67-(j===0?10:0),14,14,j===0?leaf:gold);
        poly(g,[[x-40,69],[x+40,69],[x+30,99],[x-30,99]],amber);
        g.box(x-46,103,92,32,ink);g.label(value,x-33,125,15,true,white);
      });
    });
    card(61,'One standard die',137,g=>{
      const pips=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
      for(let i=1;i<=6;i++){
        const x=8+(i-1)*51;g.box(x,51,47,47,blue);g.box(x+2,53,43,43,white);
        for(const p of pips[i])oval(g,x+11+12*(p%3),62+12*Math.floor(p/3),4,4,ink);
      }
      g.label('Each face is equally likely.',61,122,15,true);
    });
    card(62,'Syrup jars',151,g=>{
      ['0.506 L','0.560 L','0.056 L'].forEach((v,i)=>{
        const x=17+i*102;
        g.box(x,55,80,79,amber);g.box(x+6,44,68,11,ink);
        g.box(x+3,76,74,34,white);g.label(v,x+11,99,15,true);
      });
    });
    record(64,'Fruit sold',['Fruit','Mass (kg)'],[['Bananas','2.345'],['Mangoes','1.278']]);
    card(65,'Draw one marble without looking',176,g=>{
      poly(g,[[115,45],[205,45],[192,62],[231,109],[214,142],[106,142],[89,109],[128,62]],sand);
      line(g,[[112,63],[207,63]],amber,5);
      for(const [x,y] of [[131,100],[160,87],[189,100],[145,123],[176,123]]){
        oval(g,x,y,13,13,red);oval(g,x-4,y-4,3,3,white);
      }
      g.label('Only red marbles   /   Sample view',36,164,14,true);
    });
    function portions(n,title,total,each,note){
      card(n,title,174,g=>{
        for(const [x,w,h] of [[29,85,76],[212,62,54]]){
          poly(g,[[x,134],[x+4,135-h],[x+w-4,135-h],[x+w,134]],sand);
          g.box(x,134-h,w,6,amber);g.box(x,128,w,6,amber);
        }
        g.label('Supply',39,51,15,true);g.label(total,40,108,16,true);
        g.label('Each portion',193,68,15,true);g.label(each,218,113,14,true);
        line(g,[[125,103],[190,103],[181,94],[190,103],[181,112]],teal,3);
        g.label(note,23,159,14,true);
      });
    }
    portions(71,'Dividing rice','3/4 kg','1/8 kg','Make portions of equal mass.');
    record(72,'Sewing order',['Uniforms','Cloth (m)'],[['4','3'],['12','?']]);
    portions(74,'Packing flour','3 1/2 kg','1/4 kg','Donate 4 filled bags after packing.');
    card(79,'Practice activity',119,g=>strip(g,71,5,3,'Completed   3/5',teal));
    card(81,'Rice delivery',139,g=>{
      for(let i=0;i<5;i++){
        const x=10+i*61;
        poly(g,[[x,110],[x+4,74],[x+17,59],[x+9,45],[x+46,45],[x+38,59],[x+51,74],[x+55,110]],sand);
        g.box(x+12,58,31,4,amber);g.label('Rice',x+14,93,13,true);
      }
      g.label('5 bags   /   2.4 kg each',77,130,15,true);
    });
    record(82,'Vendor’s account',['Entry','Amount (PHP)'],[['Income per day','175.50'],['Transport in all','182.00']],'The vendor worked for 4 days.');
    return cards.map(([n,f])=>['LS3M-ELEM-'+String(n).padStart(3,'0'),f]);
  }

  return new Map([
    ...everydayMath(),
    ['LS3M-ELEM-001',table('Recipe Ratio',['Flour (cups)','Milk (cups)'],[['2','5'],['6','?']])],
    ['LS3M-ELEM-003',pie('Preferred Skill Courses',[['Gardening',0.35,'35%'],['Cooking',0.25,'25%'],['Other courses',0.40]],'Total: 200 learners')],
    ['LS3M-ELEM-005',pie('Family Transport Choices',[['Bicycles',0.45,'45'],['Tricycles',0.30,'30'],['Walking',0.15,'15'],['Other transport',0.10,'10']],'Total: 100 families')],
    ['LS3M-ELEM-010',circleDiagram('A straight segment crosses the round cake through its center, from edge to edge.','diameter','','Round cake viewed from above')],
    ['LS3M-ELEM-013',plot('Seedling Measurements','cm',[['Week 1',4],['Week 2',7],['Week 3',10],['Week 4',13]],15,3,true)],
    ['LS3M-ELEM-014',prism('A rectangular box, 10 cm long, 6 cm wide and 5 cm high.',10,6,5,{caption:'Water box'})],
    ['LS3M-ELEM-015',figure(155,'Trapezoidal lot. Parallel sides are 8 m and 14 m. The perpendicular height is 6 m.',({label,path})=>{
      outline(path,[[78,118],[260,118],[219,40],[115,40]]);
      path([[137,40],[137,118]],{stroke:amber,weight:1.5});
      rightMark(path,137,118,1,-1);
      label('8 m',156,30,13,true);
      label('14 m',151,140,13,true);
      label('6 m',145,84,13,true);
    })],
    ['LS3M-ELEM-017',table('Electric Meter Readings',['When','Reading (kWh)'],[['Beginning of month','2,450'],['End of month','2,585']])],
    ['LS3M-ELEM-018',pie('Monthly Household Budget',[['Food',0.40,'40%'],['Rent',0.30,'30%'],['Transport',0.20,'20%'],['Savings',0.10,'10%']])],
    ['LS3M-ELEM-020',figure(157,'A milk can with two circular bases and a curved side.',({box,label,path})=>{
      box(103,41,114,77,pale);
      path([[103,41],[103,118],...arc(160,118,57,Math.PI,0).map(([x,y])=>[x,118+(y-118)*0.25]),[217,41]],
        {stroke:blue,weight:1.8});
      outline(path,arc(160,41,57,0,2*Math.PI).map(([x,y])=>[x,41+(y-41)*0.25]),'#d4e9f4');
      label('MILK',143,86,15,true);
    })],
    ['LS3M-ELEM-021',circleDiagram('Side view of a bicycle wheel. Its radius is 10 cm. Use pi = 3.14.','radius','10 cm','Bicycle wheel. Use pi = 3.14.')],
    ['LS3M-ELEM-024',figure(132,'Triangular garden. The side lengths are 5 m, 5 m and 8 m.',({label,path})=>{
      outline(path,[[85,100],[229,100],[157,46]]);
      label('5 m',101,68,13,true);
      label('5 m',203,68,13,true);
      label('8 m',149,121,13,true);
    })],
    ['LS3M-ELEM-026',figure(181,'Stage floor with a rectangle measuring 8 m by 5 m and an attached triangle. Its base is 4 m along the rectangle side, and its perpendicular height is 3 m. The shapes do not overlap.',({label,path})=>{
      outline(path,[[66,33],[194,33],[194,113],[66,113]]);
      outline(path,[[130,113],[194,113],[183,161]],'#d8ebe8');
      path([[183,113],[183,161]],{stroke:amber,weight:1.4});
      rightMark(path,183,113,-1,1);
      label('8 m',120,24,13,true);
      label('5 m',38,76,13,true);
      label('4 m',149,106,12,true);
      label('3 m',196,145,12,true);
    })],
    ['LS3M-ELEM-036',figure(138,'A box contains 3 red tokens, 2 blue tokens, and 5 yellow tokens. One is drawn randomly.',({box,label,path})=>{
      box(14,13,292,96,pale);
      [[3,'Red','#a63841','R'],[2,'Blue',blue,'B'],[5,'Yellow','#b17718','Y']].forEach(([count,name,color,letter],i)=>{
        const y=33+i*29;
        label(name,28,y+4,13,true);
        for(let j=0;j<count;j++){
          const x=120+j*28;
          path(arc(x,y,10,0,Math.PI*2),{fill:color,closed:true});
          label(letter,x-4,y+4,11,true,white);
        }
      });
      label('One token is drawn at random.',14,128,12);
    })],
    ['LS3M-ELEM-038',figure(146,'Garden plan. A 6 m by 4 m rectangle and an attached 2 m by 2 m square share an edge and do not overlap.',({label,path})=>{
      outline(path,[[63,32],[195,32],[195,120],[63,120]]);
      outline(path,[[195,76],[239,76],[239,120],[195,120]],'#d8ebe8');
      label('6 m',120,22,13,true);
      label('4 m',35,79,13,true);
      label('2 m',243,102,12,true);
      label('2 m',207,137,12,true);
    })],
    ['LS3M-ELEM-044',prism('A cube-shaped block with an edge length of 4 cm.',4,4,4,{single:'4 cm'})],
    ['LS3M-ELEM-045',pie('Learning Center Library Books',[['Science',0.25,'1/4'],['Other books',0.75]])],
    ['LS3M-ELEM-047',plot('Recyclables Collected','kg',[['Boys',18],['Girls',25]],30,5,false,true)],
    ['LS3M-ELEM-048',pie('Monthly Budget',[['Transportation',0.20,'20%'],['Other expenses',0.80]],'Total: PHP 12,000')],
    ['LS3M-ELEM-050',figure(129,'A tire label recommends 35 psi. The pressure gauge display reads 28 psi.',({box,label})=>{
      box(13,14,141,99,pale);
      box(166,14,141,99,ink);
      label('Tire label',26,41,15,true);
      label('Recommended',26,59,12);
      label('35 psi',26,89,23,true);
      label('Pressure gauge',180,41,15,true,white);
      box(177,57,119,42,'#d6eedb');
      label('28 psi',197,85,23,true);
    })],
    ['LS3M-ELEM-052',figure(173,'A flat net for a rectangular box 8 cm long, 5 cm wide and 2 cm high. All six faces are to be covered with wrapping paper, with no overlap or waste.',({label,path})=>{
      let x=38;
      [8,5,8,5].forEach((dimension,i)=>{
        const edge=x+dimension*9;
        outline(path,[[x,67],[edge,67],[edge,85],[x,85]],i%2?'#d8ebe8':pale);
        x=edge;
      });
      outline(path,[[38,22],[110,22],[110,67],[38,67]],'#d4e9f4');
      outline(path,[[38,85],[110,85],[110,130],[38,130]],'#d4e9f4');
      label('8 cm',58,15,12,true);
      label('5 cm',114,46,12,true);
      label('2 cm',277,80,12,true);
      label('Cover all six faces. No overlap or waste.',14,157,12);
    })],
    ['LS3M-ELEM-056',figure(145,'A parallelogram garden with adjacent sides of 14 m and 9 m.',({label,path})=>{
      outline(path,[[51,113],[219,113],[269,34],[101,34]]);
      label('14 m',123,132,13,true);
      label('9 m',248,81,13,true);
    })],
    ['LS3M-ELEM-059',rhombus('A tile has four sides marked equal and angles that are not all right angles.')],
    ['LS3M-ELEM-060',prism('A rectangular container shown closed, 5 cm long, 4 cm wide and 3 cm high.',5,4,3,{caption:'Closed rectangular container'})],
    ['LS3M-ELEM-063',pie('Learners’ Devices',[['Phones',0.60,'60%'],['Tablets',0.20,'20%'],['Laptops',0.20,'20%']],'Internet quality is not shown.')],
    ['LS3M-ELEM-066',figure(146,'Four layers of tiles. Each layer has four rows of four tiles.',({box,label})=>{
      label('Tile Layers',14,23,16,true);
      for(let layer=0;layer<4;layer++){
        const x=19+76*layer;
        for(let row=0;row<4;row++){
          for(let col=0;col<4;col++)box(x+12*col,43+12*row,10,10,blue);
        }
        label('Layer '+(layer+1),x+1,108,11);
      }
      label('Each grid is one layer viewed from above.',13,133,12);
    })],
    ['LS3M-ELEM-067',circleDiagram('A circular lid has a diameter of 14 cm. Use pi = 22/7.','diameter','14 cm','Circular lid. Use pi = 22/7.')],
    ['LS3M-ELEM-070',circleDiagram('On a circular clock, a straight segment joins its center to its edge.','radius','','Clock viewed from above')],
    ['LS3M-ELEM-073',prism('A closed gift box with six congruent square faces.',4,4,4,{caption:'Gift box with six congruent square faces',dimensions:false})],
    ['LS3M-ELEM-075',figure(147,'A triangular warning sign has an interior angle marked 110 degrees at the left end of the horizontal base.',({label,path})=>{
      const x=106,y=114;
      outline(path,[[x,y],[257,y],point(x,y,93,-110*Math.PI/180)],'#ffebaa');
      label('Warning sign',191,42,14,true);
      path(arc(x,y,24,0,-110*Math.PI/180),{stroke:amber,weight:1.7});
      label('110°',132,99,14,true);
    })],
    ['LS3M-ELEM-076',figure(154,'A triangular flower bed has a 12 m base and a perpendicular height of 5 m.',({label,path})=>{
      outline(path,[[62,117],[230,117],[142,47]]);
      path([[142,47],[142,117]],{stroke:amber,weight:1.6});
      rightMark(path,142,117,1,-1);
      label('12 m',130,139,13,true);
      label('5 m',151,85,13,true);
    })],
    ['LS3M-ELEM-078',prism('A wooden cube with 6 cm edges is painted on all six faces.',6,6,6,{single:'6 cm',caption:'All six faces are painted.'})],
    ['LS3M-ELEM-083',table('Fruit Count',['Fruit','Count'],[['Apples','12'],['Oranges','8']])],
    ['LS3M-ELEM-084',table('Water Meter Readings',['When','Reading (m³)'],[['First reading','1,268'],['Second reading','1,287']],'PHP 25 per cubic meter. No other fees.')],
    ['LS3M-ELEM-085',table('Learning Center Attendance',['Day','Learners'],[['Monday','18'],['Tuesday','21'],['Wednesday','17'],['Thursday','24']])],
    ['LS3M-ELEM-086',plot('Rice Sold','kg',[['Mon',30],['Tue',45],['Wed',25],['Thu',40]],50,10)],
    ['LS3M-ELEM-087',figure(150,'A window frame with two pairs of parallel opposite sides and four right angles.',({path,label})=>{
      label('Window frame',109,18,14,true);
      label('Both pairs of opposite sides are parallel.',35,141,12);
      outline(path,[[58,27],[252,27],[252,119],[58,119]]);
      rightMark(path,58,27);rightMark(path,252,27,-1);
      rightMark(path,58,119,1,-1);rightMark(path,252,119,-1,-1);
    })],
    ['LS3M-ELEM-089',rhombus('A school sign with four equal sides, each 7.5 cm long.','7.5 cm each side')],
    ['LS3M-ELEM-090',prism('A cube-shaped storage box with side length 3 cm.',3,3,3,{single:'3 cm'})],
  ]);
})();

// Retain the illustration (or text-only stimulus) used by pre-update snapshots.
((figures)=>{
  function register(id,height,stimulus,description,draw){
    const old=figures.get(id);
    figures.set(id,{width:320,height,description,previous:{stimulus,figure:old},draw:g=>draw(g,old)});
  }
  register('LS3M-ELEM-083',156,"The class recorded 12 apples and 8 oranges in a table.","One basket holds 12 apples and 8 oranges. The row for two identical baskets has two blanks.",(g)=>{
    g.box(0,0,320,156,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Fruit in identical baskets",10,22,15,true,"#ffffff");
    g.box(9,42,99,33,"#c6e7df");
    g.label("Baskets",20,64,15,true,"#153456");
    g.box(110,42,99,33,"#c6e7df");
    g.label("Apples",121,64,15,true,"#153456");
    g.box(211,42,99,33,"#c6e7df");
    g.label("Oranges",222,64,15,true,"#153456");
    g.box(9,77,99,33,"#ffffff");
    g.label("1",20,99,15,false,"#153456");
    g.box(110,77,99,33,"#ffffff");
    g.label("12",121,99,15,false,"#153456");
    g.box(211,77,99,33,"#ffffff");
    g.label("8",222,99,15,false,"#153456");
    g.box(9,112,99,33,"#ffffff");
    g.label("2",20,134,15,false,"#153456");
    g.box(110,112,99,33,"#ffffff");
    g.label("?",121,134,15,false,"#153456");
    g.box(211,112,99,33,"#ffffff");
    g.label("?",222,134,15,false,"#153456");
  });
  register('LS3M-ELEM-025',174,"The learning center wants to know how learners travel to class. Every learner must answer using the same options.","Travel survey. Mark one way of traveling that covers the greatest distance to class. Choices are Walking, Bicycle, Bus and Other.",(g)=>{
    g.box(0,0,320,174,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Travel survey • Sample",10,22,15,true,"#ffffff");
    g.label("How do you travel for the greatest",12,55,14,false,"#153456");
    g.label("distance on your way to class?",12,74,14,false,"#153456");
    g.label("Mark one answer.",12,98,14,true,"#153456");
    g.box(15,110,18,18,"#426278");
    g.box(17,112,14,14,"#ffffff");
    g.label("Walking",41,124,14,false,"#153456");
    g.box(161,110,18,18,"#426278");
    g.box(163,112,14,14,"#ffffff");
    g.label("Bicycle",187,124,14,false,"#153456");
    g.box(15,142,18,18,"#426278");
    g.box(17,144,14,14,"#ffffff");
    g.label("Bus",41,156,14,false,"#153456");
    g.box(161,142,18,18,"#426278");
    g.box(163,144,14,14,"#ffffff");
    g.label("Other",187,156,14,false,"#153456");
  });
})(globalThis.ls3MathFigures);

// Original Elementary LS3 Mathematics classroom samples for Set D.
(function(){
const descriptions={
  "97": "Bunting pattern. One section has 3 round flags and 4 square flags. A longer section with the same ratio has 12 round flags and an unknown number of square flags.",
  "99": "Market stall record. Sales were ₱240.50 per day for 3 days. Stall rent was ₱35.00 per day. There was one delivery charge of ₱48.00 for the entire period.",
  "105": "A dial gauge marked in psi shows 20, 24, 28, 32, 36 and 40 at equal intervals. One smaller mark lies halfway between each pair. The needle points halfway between 28 and 32. The target is 36 psi.",
  "106": "A circular embroidery hoop has center O. A straight segment joins points A and B on opposite edges and passes through O.",
  "108": "A triangular cloth panel has sides measuring 6 cm, 7 cm and 9 cm.",
  "109": "A triangular sail has a horizontal base of 10 m. The perpendicular height from its top to the base is 4 m. The sloping left edge is 5 m.",
  "110": "A garden consists of a 9 m by 6 m rectangle and a triangular section attached along the full 6 m side. The tip extends 4 m beyond that side at right angles. There is no overlap.",
  "115": "Water bill. Previous reading 854 m³. Current reading 872 m³. Water charge ₱20 per m³. Fixed fee ₱35 for the month. No other charges.",
  "116": "Reading survey. Mark one place where you spent the most time reading yesterday. Choices are Home, Library, Bus and Other.",
  "117": "Library loans. Storybooks 36, atlases 19, magazines 42 and dictionaries 24.",
  "118": "Seedlings planted. On Monday Group A planted 18 and Group B planted 26. On Friday Group A planted 30 and Group B planted 24.",
  "119": "A workshop uses 200 minutes in all. A pie chart assigns 50% to practice, 30% to discussion and 20% to breaks."
},ink='#173651',teal='#08685d',mint='#d7f0e7',white='#ffffff',gold='#fac55e',rust='#8c4226'
function add(n,height,title,paint){
globalThis.ls3MathFigures.set('LS3M-ELEM-'+String(n).padStart(3,'0'),{width:320,height,description:descriptions[n],draw(g){
 const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
 const T=(s,x,y,z=15,b=false,c=ink)=>g.label(s,x,y,z,b,c)
 const F=(pts,fill)=>g.path(pts,{fill,closed:true})
 B(0,0,320,height,'#e9f4f9');B(0,0,320,35,ink);T(title,12,23,16,true,white);T('SAMPLE',253,22,12,true,gold)
 const R=(y,cols,rows,h=36)=>rows.forEach((row,i)=>row.forEach((v,j)=>{
 B(cols[j],y+i*h,cols[j+1]-cols[j]-2,h-2,i?white:mint)
 v.split('/').forEach((s,l)=>T(s,cols[j]+7,y+i*h+(v.includes('/')?h/2-4+l*18:h/2+5),15,!i,i?ink:teal))
 }))
 const dot=(x,y,r,c)=>F(Array.from({length:64},(_,k)=>[x+r*Math.cos(k*Math.PI/32),y+r*Math.sin(k*Math.PI/32)]),c)
 paint(B,T,F,R,dot,g)
}})
}
add(97,193,'Bunting pattern',(B,T,F,R)=>{
 T('Both sections use the same ratio.',14,60,16,true)
 R(74,[9,111,210,313],[['Section','Round flags','Square flags'],['Original','3','4'],['Longer','12','?']],36)
})
add(99,203,'Market stall record',(B,T,F,R)=>{
 T('Three days at the market',13,60,16,true)
 R(72,[9,105,198,313],[['Entry','Amount','Frequency'],['Sales','₱240.50','Each day'],['Stall rent','₱35.00','Each day'],['Delivery','₱48.00','Once in all']],30)
})
add(105,218,'Air pressure gauge',(B,T,F,R,dot)=>{
 B(10,44,300,164);const p=(i,r)=>[160-r*Math.cos(i*Math.PI/10),162-r*Math.sin(i*Math.PI/10)]
 F([...[...Array(61)].map((_,i)=>p(i/6,89)),...[...Array(61)].map((_,i)=>p(10-i/6,86))],ink)
 for(let i=0;i<=10;i++){
 F([p(i-.05,88),p(i+.05,88),p(i+.05,i%2?78:72),p(i-.05,i%2?78:72)],ink)
 if(!(i%2)){let [x,y]=p(i,105);T(String(20+i*2),x-9,y+5,16,true)}
 }
 F([[154,162],[160,84],[166,162]],rust);dot(160,162,7,ink);T('psi',179,151,16,true)
 T('Target pressure: 36 psi',72,194,16,true,teal)
})
add(106,220,'Embroidery hoop',(B,T,F,R,dot)=>{
 B(9,44,302,167);dot(160,127,76,ink);dot(160,127,73,white);B(84,125,152,4,teal)
 for(let x of [85,160,235])dot(x,127,5,ink)
 T('A',61,133,18,true);T('B',247,133,18,true);T('O',153,116,17,true);T('Center',136,152,16)
})
add(108,217,'Cloth panel',(B,T,F)=>{
 B(9,44,302,164);F([[60,173],[260,173],[144,69]],ink);F([[66,170],[252,170],[144,74]],mint)
 T('6 cm',52,116,17,true);T('7 cm',219,116,17,true);T('9 cm',138,195,17,true)
})
add(109,214,'Triangular sail',(B,T,F)=>{
 B(9,44,302,161);F([[40,168],[112,72],[280,168]],ink);F([[46,165],[113,76],[269,165]],mint)
 for(let i=0;i<8;i++)B(111,75+i*11,2,7,ink)
 B(112,151,15,2,ink);B(125,151,2,16,ink)
 T('5 m',37,115,17,true);T('4 m',123,130,17,true);T('10 m',140,190,17,true)
})
add(110,218,'Garden plan',(B,T,F)=>{
 B(9,44,302,165);B(58,74,171,114,ink);B(61,77,165,108,mint)
 F([[229,74],[305,131],[229,188]],ink);F([[229,78],[300,131],[229,184]],'#ffe6ad')
 for(let i=0;i<7;i++)B(229+i*10,130,7,2,ink)
 B(229,132,11,2,ink);B(239,132,2,12,ink);B(229,142,12,2,ink)
 T('9 m',125,66,17,true);T('6 m',18,137,17,true);T('4 m',238,124,15,true)
})
add(115,230,'Monthly water bill',(B,T,F,R)=>{
 R(46,[9,205,313],[['Item','Amount'],['Previous reading','854 m³'],['Current reading','872 m³'],['Water charge per m³','₱20'],['Monthly fixed fee','₱35']],31)
 T('No other charges.',15,217,15)
})
add(116,208,'Reading survey',(B,T)=>{
 B(9,44,302,155);T('Where did you spend the most',20,70,17,true);T('time reading yesterday?',20,92,17,true)
 T('Mark one place.',20,117,15,true,teal)
 ;['Home','Library','Bus','Other'].forEach((s,i)=>{let x=21+139*(i%2),y=i<2?132:165;B(x,y,17,17,ink);B(x+2,y+2,13,13,white);T(s,x+25,y+14,16)})
})
add(117,210,'Library loans',(B,T,F,R)=>{
 R(45,[9,174,313],[['Material','Copies borrowed'],['Storybooks','36'],['Atlases','19'],['Magazines','42'],['Dictionaries','24']],31)
})
add(118,239,'Seedlings planted',(B,T)=>{
 B(9,44,302,186)
 ;['Monday','Friday'].forEach((day,j)=>{let y=65+j*91;T(day,17,y,16,true);B(91,y+6,2,54,ink)
 for(let i=0;i<2;i++){let n=[[18,26],[30,24]][j][i],top=y+9+i*26;T(i?'Group B':'Group A',17,top+16,15);B(93,top,n*6,20,i?teal:ink);T(String(n),100+n*6,top+16,16,true)}
 })
})
add(119,244,'Workshop time',(B,T,F)=>{
 B(9,44,302,191);T('Total time: 200 minutes',68,67,16,true)
 const sector=(a,b,c)=>F([[160,153],...Array.from({length:61},(_,k)=>{let t=Math.PI*(a+(b-a)*k/60);return [160+77*Math.cos(t),153+77*Math.sin(t)]})],c)
 sector(-.5,.5,ink);sector(.5,1.1,mint);sector(1.1,1.5,gold)
 T('50%',179,158,16,true,white);T('30%',115,184,16,true);T('20%',119,123,16,true)
 T('Practice',241,158,15,true);T('Discussion',12,199,14,true);T('Breaks',39,99,15,true)
 B(84,194,15,2,ink);B(87,98,25,2,ink)
})
})();
// Approved mobile and report illustrations. Saved trials retain their original context.
((figures)=>{
  function circle(path,x,y,r,fill){
    path(Array.from({length:32},(_,k)=>{
      const angle=k*Math.PI/16;
      return [x+r*Math.cos(angle),y+r*Math.sin(angle)];
    }),{closed:true,fill});
  }
  figures.set('LS3M-ELEM-013', {
    width:320, height:249, description:"Seedling Measurements. Week 1: 4 cm; Week 2: 7 cm; Week 3: 10 cm; Week 4: 13 cm.",
    previous:figures.get('LS3M-ELEM-013')?.previous,
    draw({box,label,path}) {
      box(0.0,0.0,320.0,249.0,'#ffffff');
      box(0.0,0.0,320.0,35.0,'#143653');
      label("Seedling height (cm)",12.0,24,17,true,'#ffffff');
      path([[38.0,215.0],[311.0,215.0]],{stroke:'#143653',weight:1});
      label("0",21.62,220,15,false,'#143653');
      path([[38.0,184.0],[311.0,184.0]],{stroke:'#bfced8',weight:1});
      label("3",21.62,189,15,false,'#143653');
      path([[38.0,153.0],[311.0,153.0]],{stroke:'#bfced8',weight:1});
      label("6",21.62,158,15,false,'#143653');
      path([[38.0,122.0],[311.0,122.0]],{stroke:'#bfced8',weight:1});
      label("9",21.62,127,15,false,'#143653');
      path([[38.0,91.0],[311.0,91.0]],{stroke:'#bfced8',weight:1});
      label("12",13.25,96,15,false,'#143653');
      path([[38.0,60.0],[311.0,60.0]],{stroke:'#bfced8',weight:1});
      label("15",13.25,65,15,false,'#143653');
      label("4",66.25,164.66666666666666,17,true,'#143653');
      label("Week 1",43.88,239,16,false,'#143653');
      path([[71.0,173.667],[139.0,142.667]],{stroke:'#1e6390',weight:3});
      label("7",134.25,133.66666666666669,17,true,'#143653');
      label("Week 2",111.88,239,16,false,'#143653');
      path([[139.0,142.667],[207.0,111.667]],{stroke:'#1e6390',weight:3});
      label("10",197.5,102.66666666666667,17,true,'#143653');
      label("Week 3",179.88,239,16,false,'#143653');
      path([[207.0,111.667],[275.0,80.667]],{stroke:'#1e6390',weight:3});
      label("13",265.5,71.66666666666666,17,true,'#143653');
      label("Week 4",247.88,239,16,false,'#143653');
      circle(path,71.0,173.667,4.0,'#1e6390');
      circle(path,139.0,142.667,4.0,'#1e6390');
      circle(path,207.0,111.667,4.0,'#1e6390');
      circle(path,275.0,80.667,4.0,'#1e6390');
    }
  });
  figures.set('LS3M-ELEM-047', {
    width:320, height:249, description:"Recyclables Collected. Boys: 18 kg; Girls: 25 kg.",
    previous:figures.get('LS3M-ELEM-047')?.previous,
    draw({box,label,path}) {
      box(0.0,0.0,320.0,249.0,'#ffffff');
      box(0.0,0.0,320.0,35.0,'#143653');
      label("Recyclables collected (kg)",12.0,24,17,true,'#ffffff');
      path([[38.0,215.0],[311.0,215.0]],{stroke:'#143653',weight:1});
      label("0",21.62,220,15,false,'#143653');
      path([[38.0,184.0],[311.0,184.0]],{stroke:'#bfced8',weight:1});
      label("5",21.62,189,15,false,'#143653');
      path([[38.0,153.0],[311.0,153.0]],{stroke:'#bfced8',weight:1});
      label("10",13.25,158,15,false,'#143653');
      path([[38.0,122.0],[311.0,122.0]],{stroke:'#bfced8',weight:1});
      label("15",13.25,127,15,false,'#143653');
      path([[38.0,91.0],[311.0,91.0]],{stroke:'#bfced8',weight:1});
      label("20",13.25,96,15,false,'#143653');
      path([[38.0,60.0],[311.0,60.0]],{stroke:'#bfced8',weight:1});
      label("25",13.25,65,15,false,'#143653');
      box(92.0,103.4,42.0,111.6,'#086c69');
      label("18",103.5,94.4,17,true,'#143653');
      label("Boys",95.25,239,16,false,'#143653');
      box(213.0,60.0,42.0,155.0,'#a54819');
      label("25",224.5,51.0,17,true,'#143653');
      label("Girls",217.56,239,16,false,'#143653');
    }
  });
  figures.set('LS3M-ELEM-086', {
    width:320, height:249, description:"Rice Sold. Mon: 30 kg; Tue: 45 kg; Wed: 25 kg; Thu: 40 kg.",
    previous:figures.get('LS3M-ELEM-086')?.previous,
    draw({box,label,path}) {
      box(0.0,0.0,320.0,249.0,'#ffffff');
      box(0.0,0.0,320.0,35.0,'#143653');
      label("Rice sold (kg)",12.0,24,17,true,'#ffffff');
      path([[38.0,215.0],[311.0,215.0]],{stroke:'#143653',weight:1});
      label("0",21.62,220,15,false,'#143653');
      path([[38.0,184.0],[311.0,184.0]],{stroke:'#bfced8',weight:1});
      label("10",13.25,189,15,false,'#143653');
      path([[38.0,153.0],[311.0,153.0]],{stroke:'#bfced8',weight:1});
      label("20",13.25,158,15,false,'#143653');
      path([[38.0,122.0],[311.0,122.0]],{stroke:'#bfced8',weight:1});
      label("30",13.25,127,15,false,'#143653');
      path([[38.0,91.0],[311.0,91.0]],{stroke:'#bfced8',weight:1});
      label("40",13.25,96,15,false,'#143653');
      path([[38.0,60.0],[311.0,60.0]],{stroke:'#bfced8',weight:1});
      label("50",13.25,65,15,false,'#143653');
      box(50.0,122.0,42.0,93.0,'#086c69');
      label("30",61.5,113.0,17,true,'#143653');
      label("Mon",55.44,239,16,false,'#143653');
      box(118.0,75.5,42.0,139.5,'#086c69');
      label("45",129.5,66.5,17,true,'#143653');
      label("Tue",125.25,239,16,false,'#143653');
      box(186.0,137.5,42.0,77.5,'#086c69');
      label("25",197.5,128.5,17,true,'#143653');
      label("Wed",190.56,239,16,false,'#143653');
      box(254.0,91.0,42.0,124.0,'#086c69');
      label("40",265.5,82.0,17,true,'#143653');
      label("Thu",261.25,239,16,false,'#143653');
    }
  });
})(globalThis.ls3MathFigures);
