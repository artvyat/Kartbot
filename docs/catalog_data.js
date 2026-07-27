const CATALOGS_DATA = {
  mona: {
    1: {
      code: '2011',
      count: 13,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13'],
      specs: {
        width: '300 cm',
        weight: '419 gr/msq',
        composition: '85% Vi / 15% L',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      },
      fabricSpecs: {
        1:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        2:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        3:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        4:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        5:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        6:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        7:  { weight: '505 gr/msq', composition: '18% Vi / 13% L / 26% Ac / 43% P' },
        8:  { weight: '505 gr/msq', composition: '18% Vi / 13% L / 26% Ac / 43% P' },
        9:  { weight: '505 gr/msq', composition: '18% Vi / 13% L / 26% Ac / 43% P' },
        10: { weight: '505 gr/msq', composition: '18% Vi / 13% L / 26% Ac / 43% P' },
        11: { weight: '507 gr/msq', composition: '61% Vi / 6% L / 13% Ac / 20% P' },
        12: { weight: '507 gr/msq', composition: '61% Vi / 6% L / 13% Ac / 20% P' },
        13: { weight: '507 gr/msq', composition: '61% Vi / 6% L / 13% Ac / 20% P' }
      }
    },
    2: {
      code: '246',
      count: 18,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13','#14','#15','#16','#17','#18'],
      specs: {
        width: '300 cm',
        weight: '332 gr/msq',
        composition: '38% Rayon / 62% Polyester',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      },
      fabricSpecs: {
        1:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        2:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        3:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        4:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        5:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        6:  { patternRepeat: 'H: 37 cm / V: 40 cm' },
        7:  { weight: '272 gr/msq', composition: '100% Polyester' },
        8:  { weight: '272 gr/msq', composition: '100% Polyester' },
        9:  { weight: '272 gr/msq', composition: '100% Polyester' },
        10: { weight: '272 gr/msq', composition: '100% Polyester' },
        11: { weight: '272 gr/msq', composition: '100% Polyester' },
        12: { weight: '272 gr/msq', composition: '100% Polyester' },
        13: { weight: '302 gr/msq', composition: '12% Rayon / 88% Polyester', patternRepeat: 'H: 74 cm / V: 76 cm' },
        14: { weight: '302 gr/msq', composition: '12% Rayon / 88% Polyester', patternRepeat: 'H: 74 cm / V: 76 cm' },
        15: { weight: '302 gr/msq', composition: '12% Rayon / 88% Polyester', patternRepeat: 'H: 74 cm / V: 76 cm' },
        16: { weight: '302 gr/msq', composition: '12% Rayon / 88% Polyester', patternRepeat: 'H: 74 cm / V: 76 cm' },
        17: { weight: '302 gr/msq', composition: '12% Rayon / 88% Polyester', patternRepeat: 'H: 74 cm / V: 76 cm' },
        18: { weight: '302 gr/msq', composition: '12% Rayon / 88% Polyester', patternRepeat: 'H: 74 cm / V: 76 cm' }
      }
    },
    3: {
      code: '1711',
      count: 17,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13','#14','#15','#16','#17'],
      specs: {
        width: '300 cm',
        weight: '367 gr/msq',
        composition: '10% Linen / 22% Rayon / 68% Polyester',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      },
      fabricSpecs: {
        1:  { patternRepeat: 'H: 74 cm / V: 75 cm' },
        2:  { patternRepeat: 'H: 74 cm / V: 75 cm' },
        3:  { patternRepeat: 'H: 74 cm / V: 75 cm' },
        4:  { patternRepeat: 'H: 74 cm / V: 75 cm' },
        5:  { patternRepeat: 'H: 74 cm / V: 75 cm' },
        6:  { patternRepeat: 'H: 74 cm / V: 75 cm' },
        7:  { weight: '317 gr/msq', composition: '15% Rayon / 85% Polyester', patternRepeat: 'H: 37 cm / V: 50 cm' },
        8:  { weight: '317 gr/msq', composition: '15% Rayon / 85% Polyester', patternRepeat: 'H: 37 cm / V: 50 cm' },
        9:  { weight: '317 gr/msq', composition: '15% Rayon / 85% Polyester', patternRepeat: 'H: 37 cm / V: 50 cm' },
        10: { weight: '317 gr/msq', composition: '15% Rayon / 85% Polyester', patternRepeat: 'H: 37 cm / V: 50 cm' },
        11: { weight: '317 gr/msq', composition: '15% Rayon / 85% Polyester', patternRepeat: 'H: 37 cm / V: 50 cm' },
        12: { weight: '317 gr/msq', composition: '15% Rayon / 85% Polyester', patternRepeat: 'H: 37 cm / V: 50 cm' },
        13: { weight: '263 gr/msq', composition: '100% Polyester', patternRepeat: 'H: 74 cm / V: 75 cm' },
        14: { weight: '263 gr/msq', composition: '100% Polyester', patternRepeat: 'H: 74 cm / V: 75 cm' },
        15: { weight: '263 gr/msq', composition: '100% Polyester', patternRepeat: 'H: 74 cm / V: 75 cm' },
        16: { weight: '263 gr/msq', composition: '100% Polyester', patternRepeat: 'H: 74 cm / V: 75 cm' },
        17: { weight: '263 gr/msq', composition: '100% Polyester', patternRepeat: 'H: 74 cm / V: 75 cm' }
      }
    },
    4: {
      code: '1412',
      count: 19,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13','#14','#15','#16','#17','#18','#19'],
      specs: {
        width: '300 cm',
        weight: '284 gr/msq',
        composition: '100% Polyester',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      },
      fabricSpecs: {
        10: { weight: '278 gr/msq' },
        11: { weight: '278 gr/msq' },
        12: { weight: '278 gr/msq' },
        13: { weight: '278 gr/msq' },
        14: { weight: '278 gr/msq' },
        15: { weight: '278 gr/msq' },
        16: { weight: '278 gr/msq' },
        17: { weight: '312 gr/msq', patternRepeat: 'H: 37 cm / V: 38.4 cm' },
        18: { weight: '312 gr/msq', patternRepeat: 'H: 37 cm / V: 38.4 cm' },
        19: { weight: '312 gr/msq', patternRepeat: 'H: 37 cm / V: 38.4 cm' }
      }
    },
    5: {
      code: '214',
      count: 20,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13','#14','#15','#16','#17','#18','#19','#20'],
      specs: {
        width: '300 cm',
        weight: '310 gr/msq',
        composition: '100% Polyester',
        martindale: '30000 rubs',
        pilling: '4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      },
      fabricSpecs: {
        11: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        12: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        13: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        14: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        15: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        16: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        17: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        18: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        19: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' },
        20: { weight: '360 gr/msq', composition: '5% Linen / 95% Polyester' }
      }
    },
    6: {
      code: '610',
      count: 21,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13','#14','#15','#16','#17','#18','#19','#20','#21'],
      specs: {
        width: '300 cm',
        weight: '263 gr/msq',
        composition: '100% Polyester',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      },
      fabricSpecs: {
        11: { weight: '245 gr/msq' },
        12: { weight: '245 gr/msq' },
        13: { weight: '245 gr/msq' },
        14: { weight: '245 gr/msq' },
        15: { weight: '245 gr/msq' },
        16: { weight: '245 gr/msq' },
        17: { weight: '245 gr/msq' },
        18: { weight: '245 gr/msq' },
        19: { weight: '245 gr/msq' },
        20: { weight: '245 gr/msq' },
        21: { weight: '245 gr/msq' }
      }
    },
    7: {
      code: '306',
      count: 13,
      colors: ['Beige','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13'],
      specs: {
        width: '300 cm',
        weight: '400 gr/msq',
        composition: '100% Polyester',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      }
    },
    8: {
      code: '149',
      count: 14,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13','#14'],
      specs: {
        width: '300 cm',
        weight: '320 gr/msq',
        composition: '100% Polyester',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      }
    },
    9: {
      code: '617',
      count: 15,
      colors: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#10','#11','#12','#13','#14','#15'],
      specs: {
        width: '310 cm',
        weight: '200 gr/msq',
        composition: '100% Polyester',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: true
      },
      fabricSpecs: {
        8:  { weight: '220 gr/msq' },
        9:  { weight: '220 gr/msq' },
        10: { weight: '220 gr/msq' },
        11: { weight: '220 gr/msq' },
        12: { weight: '220 gr/msq' },
        13: { weight: '220 gr/msq' },
        14: { weight: '220 gr/msq' },
        15: { weight: '220 gr/msq' }
      }
    }
  },
  individual: {
    1: {
      code: '01',
      count: 50,
      colors: Array.from({length: 50}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 28, prefix: 'AW5601' },
        { from: 29, to: 40, prefix: 'AW5604' },
        { from: 41, to: 50, prefix: 'AW5605' }
      ],
      specs: {
        width: '135 cm (53")',
        composition: '100% Wool',
        martindale: '42,000',
        patternRepeat: 'N/A',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        for (var i = 29; i <= 40; i++) {
          s[i] = {
            martindale: '32,000',
            patternRepeat: 'H: 2.3 cm (0.9") / V: 2.6 cm (1.0")'
          };
        }
        for (var j = 41; j <= 50; j++) {
          s[j] = {
            martindale: '32,000',
            patternRepeat: 'H: 35 cm (13.8") / V: 36 cm (14.2")'
          };
        }
        return s;
      })()
    },
    2: {
      code: '02',
      count: 75,
      colors: Array.from({length: 75}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 26, prefix: 'AW5606' },
        { from: 27, to: 53, prefix: 'AW5607' },
        { from: 54, to: 75, prefix: 'AW5608' }
      ],
      specs: {
        width: '135 cm (53")',
        composition: '100% Wool',
        martindale: '38,000',
        patternRepeat: 'N/A',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        for (var i = 54; i <= 75; i++) {
          s[i] = {
            patternRepeat: 'H: 2.2 cm (0.9")'
          };
        }
        return s;
      })()
    },
    3: {
      code: '03',
      count: 32,
      colors: Array.from({length: 32}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 6,  prefix: 'AD-91034' },
        { from: 7,  to: 8,  prefix: 'AD-91038' },
        { from: 9,  to: 12, prefix: 'AD-91035' },
        { from: 13, to: 14, prefix: 'AD-91037' },
        { from: 15, to: 20, prefix: 'AD-91033' },
        { from: 21, to: 22, prefix: 'AD-91040' },
        { from: 23, to: 24, prefix: 'AD-91039' },
        { from: 25, to: 27, prefix: 'AD-91036' },
        { from: 28, to: 32, prefix: 'AD-91005' }
      ],
      specs: {
        width: '145 cm (57")',
        composition: '51% Cotton / 17% Rayon / 12% Acrylic / 3% Linen / 17% Poly',
        patternRepeat: 'H: 74 cm (29.1") / V: 87 cm (34.3")',
        martindale: '43,000',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        // AD-91038 (7–8)
        for (var a = 7; a <= 8; a++) {
          s[a] = {
            composition: '43% Cotton / 14% Rayon / 11% Acrylic / 32% Poly',
            patternRepeat: 'H: 36 cm (14.2") / V: 18 cm (7.1")',
            martindale: '28,000'
          };
        }
        // AD-91035 (9–12)
        for (var b = 9; b <= 12; b++) {
          s[b] = {
            width: '145 cm (55")',
            composition: '53% Cotton / 16% Rayon / 12% Acrylic / 3% Linen / 16% Poly',
            patternRepeat: 'H: 36 cm (14.2") / V: 21 cm (8.3")',
            martindale: '43,000'
          };
        }
        // AD-91037 (13–14)
        for (var c = 13; c <= 14; c++) {
          s[c] = {
            composition: '50% Cotton / 8% Rayon / 9% Acrylic / 33% Poly',
            patternRepeat: 'H: 36 cm (14.2") / V: 27 cm (10.6")',
            martindale: '30,000'
          };
        }
        // AD-91033 (15–20)
        for (var d = 15; d <= 20; d++) {
          s[d] = {
            composition: '62% Cotton / 11% Wool / 14% Rayon / 10% Acrylic / 3% Poly',
            patternRepeat: 'H: 36 cm (14.2") / V: 44 cm (17.3")',
            martindale: '45,000'
          };
        }
        // AD-91040 (21–22)
        for (var e = 21; e <= 22; e++) {
          s[e] = {
            composition: '60% Rayon / 40% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 14.3 cm (5.6")',
            martindale: '26,000'
          };
        }
        // AD-91039 (23–24)
        for (var f = 23; f <= 24; f++) {
          s[f] = {
            composition: '41% Cotton / 16% Rayon / 5% Linen / 10% Acrylic / 28% Poly',
            patternRepeat: 'H: 36 cm (14.2") / V: 15 cm (5.9")',
            martindale: '28,000'
          };
        }
        // AD-91036 (25–27)
        for (var g = 25; g <= 27; g++) {
          s[g] = {
            composition: '40% Cotton / 16% Wool / 10% Linen / 34% Rayon',
            patternRepeat: 'H: 36 cm (14.2") / V: 8.5 cm (3.4")',
            martindale: '36,000'
          };
        }
        // AD-91005 (28–32)
        for (var h = 28; h <= 32; h++) {
          s[h] = {
            width: '140 cm (55")',
            composition: '15% Wool / 30.4% Acrylic / 28.6% Rayon / 26% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 77.8 cm (30.6")',
            martindale: '20,000'
          };
        }
        return s;
      })()
    },
    4: {
      code: '04',
      count: 44,
      colors: Array.from({length: 44}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 26, prefix: '8623' },
        { from: 27, to: 44, prefix: 'AW5602' }
      ],
      specs: {
        width: '140 cm (55")',
        composition: '35% Wool / 65% Acrylic',
        patternRepeat: 'H: 0.7 cm (0.3") / V: 0.8 cm (0.3")',
        martindale: '46,000',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        // AW5602 (27–44)
        for (var i = 27; i <= 44; i++) {
          s[i] = {
            width: '135 cm (53")',
            composition: '73% Wool / 27% Rayon',
            patternRepeat: 'H: 1.9 cm (0.7") / V: 4.3 cm (1.7")',
            martindale: '35,000'
          };
        }
        return s;
      })()
    },
        5: {
      code: '05',
      count: 51,
      colors: Array.from({length: 51}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 43, prefix: '8626' },
        { from: 44, to: 51, prefix: 'AD-91026' }
      ],
      specs: {
        width: '145 cm (57")',
        composition: '35% Wool / 65% Acrylic',
        patternRepeat: 'N/A',
        martindale: '46,000',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        // AD-91026 (44–51)
        for (var i = 44; i <= 51; i++) {
          s[i] = {
            width: '140 cm (55")',
            composition: '26% Wool / 23% Rayon / 8% Visc / 43% Poly',
            patternRepeat: 'H: 70 cm (27.6") / V: 75 cm (29.5")',
            martindale: '26,000'
          };
        }
        return s;
      })()
    },
        6: {
      code: '06',
      count: 38,
      colors: Array.from({length: 38}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 5,  prefix: 'AW57001' },
        { from: 6,  to: 7,  prefix: 'AW57003' },
        { from: 8,  to: 10, prefix: 'AW57005' },
        { from: 11, to: 14, prefix: 'AW57008' },
        { from: 15, to: 17, prefix: 'AW57009' },
        { from: 18, to: 21, prefix: 'AW57010' },
        { from: 22, to: 23, prefix: 'AW57011' },
        { from: 24, to: 26, prefix: 'AW57012' },
        { from: 27, to: 28, prefix: 'AW57013' },
        { from: 29, to: 31, prefix: 'AW57014' },
        { from: 32, to: 35, prefix: 'AW57015' },
        { from: 36, to: 38, prefix: 'AW57016' }
      ],
      specs: {
        width: '300 cm (118")',
        composition: '20% Visc / 15% Linen / 30% Acrylic / 35% Poly',
        patternRepeat: 'N/A',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        // AW57003 (6–7)
        for (var a = 6; a <= 7; a++) {
          s[a] = {
            composition: '18% Visc / 11% Linen / 28% Acrylic / 43% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 56 cm (22.1")'
          };
        }
        // AW57005 (8–10)
        for (var b = 8; b <= 10; b++) {
          s[b] = {
            composition: '51% Visc / 11% Acrylic / 38% Poly',
            patternRepeat: 'N/A'
          };
        }
        // AW57008 (11–14)
        for (var c = 11; c <= 14; c++) {
          s[c] = {
            composition: '18% Linen / 5% Visc / 7% Cotton / 20% Acrylic / 50% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 35 cm (13.8")'
          };
        }
        // AW57009 (15–17)
        for (var d = 15; d <= 17; d++) {
          s[d] = {
            composition: '18% Linen / 8% Visc / 23% Acrylic / 11% Cotton / 40% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 61 cm (24.0")'
          };
        }
        // AW57010 (18–21)
        for (var e = 18; e <= 21; e++) {
          s[e] = {
            composition: '15% Linen / 33% Visc / 15% Cotton / 37% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 29 cm (11.4")'
          };
        }
        // AW57011 (22–23)
        for (var f = 22; f <= 23; f++) {
          s[f] = {
            composition: '69% Visc / 11% Linen / 20% Poly',
            patternRepeat: 'N/A'
          };
        }
        // AW57012 (24–26)
        for (var g = 24; g <= 26; g++) {
          s[g] = {
            composition: '18% Linen / 10% Visc / 72% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 38 cm (15.0")'
          };
        }
        // AW57013 (27–28)
        for (var h = 27; h <= 28; h++) {
          s[h] = {
            composition: '18% Linen / 13% Visc / 5% Acrylic / 64% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 98 cm (38.6")'
          };
        }
        // AW57014 (29–31)
        for (var k = 29; k <= 31; k++) {
          s[k] = {
            composition: '18% Linen / 23% Visc / 59% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 91 cm (35.8")'
          };
        }
        // AW57015 (32–35)
        for (var m = 32; m <= 35; m++) {
          s[m] = {
            composition: '15% Linen / 18% Cotton / 10% Acrylic / 57% Poly',
            patternRepeat: 'H: 148 cm (58.3") / V: 93 cm (36.6")'
          };
        }
        // AW57016 (36–38)
        for (var n = 36; n <= 38; n++) {
          s[n] = {
            composition: '18% Linen / 10% Cotton / 7% Visc / 15% Acrylic / 50% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 166 cm (65.4")'
          };
        }
        return s;
      })()
    },
    7: {
      code: '07',
      count: 54,
      colors: Array.from({length: 54}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 6,  prefix: 'W6639' },
        // W6646: реальные артикулы 1,2,3,6,7 -> позиции 7..11
        { from: 7,  to: 11, prefix: 'W6646', articleNumbers: [1, 2, 3, 6, 7] },
        { from: 12, to: 14, prefix: 'W6801' },
        { from: 15, to: 17, prefix: 'W6802' },
        { from: 18, to: 20, prefix: 'W6803' },
        { from: 21, to: 25, prefix: 'W6813' },
        { from: 26, to: 30, prefix: 'W6814' },
        { from: 31, to: 36, prefix: 'W6816' },
        { from: 37, to: 42, prefix: 'W6818' },
        { from: 43, to: 47, prefix: 'W6819' },
        { from: 48, to: 54, prefix: 'W6820' }
      ],
      specs: {
        width: '300 cm (118")',
        composition: '100% Poly',
        patternRepeat: 'H: 37 cm (14.6") / V: 37 cm (14.6")',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        // W6646 (позиции 7–11)
        for (var a = 7; a <= 11; a++) {
          s[a] = {
            composition: '100% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 38.5 cm (15.2")'
          };
        }
        // W6801 (12–14)
        for (var b = 12; b <= 14; b++) {
          s[b] = {
            composition: '10% Acrylic / 90% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 52 cm (20.5")'
          };
        }
        // W6802 (15–17)
        for (var c = 15; c <= 17; c++) {
          s[c] = {
            composition: '5% Linen / 7% Visc / 9% Acrylic / 79% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 72 cm (28.4")'
          };
        }
        // W6803 (18–20)
        for (var d = 18; d <= 20; d++) {
          s[d] = {
            composition: '5% Linen / 7% Rayon / 9% Acrylic / 79% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 60 cm (23.6")'
          };
        }
                // W6813 (21–25)
        for (var e = 21; e <= 25; e++) {
          s[e] = {
            composition: '100% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 64 cm (25.2")'
          };
        }
        // W6814 (26–30)
        for (var f = 26; f <= 30; f++) {
          s[f] = {
            composition: '65% Rayon / 35% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 75 cm (29.5")'
          };
        }
        // W6816 (31–36)
        for (var g = 31; g <= 36; g++) {
          s[g] = {
            composition: '51% Rayon / 49% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 38 cm (15.0")'
          };
        }
        // W6818 (37–42)
        for (var h = 37; h <= 42; h++) {
          s[h] = {
            composition: '47% Rayon / 53% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 34 cm (13.4")'
          };
        }
        // W6819 (43–47)
        for (var k = 43; k <= 47; k++) {
          s[k] = {
            composition: '33% Rayon / 67% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 48 cm (18.9")'
          };
        }
        // W6820 (48–54)
        for (var m = 48; m <= 54; m++) {
          s[m] = {
            composition: '22% Rayon / 78% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 44 cm (17.3")'
          };
        }
        return s;
      })()
    },
    8: {
      code: '08',
      count: 57,
      colors: Array.from({length: 57}, function(_, i){ return '#' + (i + 1); }),
      articleGroups: [
        { from: 1,  to: 6,  prefix: 'W6621' },
        { from: 7,  to: 11, prefix: 'W6633' },
        { from: 12, to: 16, prefix: 'W6634' },
        { from: 17, to: 21, prefix: 'W6638' },
        { from: 22, to: 27, prefix: 'W6642' },
        { from: 28, to: 32, prefix: 'W6676' },
        { from: 33, to: 37, prefix: 'W6678' },
        { from: 38, to: 43, prefix: 'W6806' },
        { from: 44, to: 48, prefix: 'W6810' },
        { from: 49, to: 52, prefix: 'W6811' },
        { from: 53, to: 57, prefix: 'W6821' }
      ],
      specs: {
        width: '300 cm (118")',
        composition: '100% Poly',
        patternRepeat: 'H: 74 cm (29.1") / V: 122 cm (48.0")',
        colorFastness: '≥4',
        cleaning: ['wash30','iron','tumble','no-bleach','pro-clean'],
        patternDirection: false
      },
      fabricSpecs: (function(){
        var s = {};
        // W6633 (7–11)
        for (var a = 7; a <= 11; a++) {
          s[a] = {
            composition: '100% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 65 cm (25.6")'
          };
        }
        // W6634 (12–16)
        for (var b = 12; b <= 16; b++) {
          s[b] = {
            composition: '100% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 105 cm (41.3")'
          };
        }
        // W6638 (17–21)
        for (var c = 17; c <= 21; c++) {
          s[c] = {
            composition: '100% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 88 cm (34.7")'
          };
        }
        // W6642 (22–27)
        for (var d = 22; d <= 27; d++) {
          s[d] = {
            composition: '100% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 52 cm (20.5")'
          };
        }
        // W6676 (28–32)
        for (var e = 28; e <= 32; e++) {
          s[e] = {
            composition: '100% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 72 cm (28.4")'
          };
        }
        // W6678 (33–37)
        for (var f = 33; f <= 37; f++) {
          s[f] = {
            composition: '62% Rayon / 38% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 106 cm (41.7")'
          };
        }
        // W6806 (38–43)
        for (var g = 38; g <= 43; g++) {
          s[g] = {
            composition: '100% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 53 cm (20.9")'
          };
        }
        // W6810 (44–48)
        for (var h = 44; h <= 48; h++) {
          s[h] = {
            composition: '100% Poly',
            patternRepeat: 'H: 37 cm (14.6") / V: 53 cm (20.9")'
          };
        }
        // W6811 (49–52)
        for (var k = 49; k <= 52; k++) {
          s[k] = {
            composition: '26% Rayon / 74% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 76 cm (29.9")'
          };
        }
        // W6821 (53–57)
        for (var m = 53; m <= 57; m++) {
          s[m] = {
            composition: '53% Rayon / 47% Poly',
            patternRepeat: 'H: 74 cm (29.1") / V: 82 cm (32.3")'
          };
        }
        return s;
      })()
    }
  }
};




const COLLECTION_PREFIX = { mona: 'MN', individual: 'IN' };