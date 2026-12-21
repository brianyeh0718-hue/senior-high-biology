/*
  網站目錄資料：新增或上線一個章節時，只要修改這個檔案。
  - ready: true  → 首頁與冊別目錄會顯示可點選的卡片
  - ready: false → 顯示「準備中」
  - path 是相對於網站根目錄的資料夾（結尾要有 /）
  教科書為龍騰版；其他章節做到時再加入，不要先猜章名。
*/
window.SITE = {
  title: '高中生物互動教學網',
  books: [
    {
      id: 'elective3',
      title: '選修生物 III',
      grade: '龍騰版',
      path: 'elective3/',
      chapters: [
        { no: '第二章', title: '循環與消化', path: 'elective3/ch2/', ready: true,
          desc: '循環系統的類型與心臟、血管與血壓、血液與淋巴系統、消化系統與消化作用、養分的吸收與消化的調節；含心智圖與 68 張學習卡', cover: 'elective3/ch2/assets/slides/slide01.jpg' },
        { no: '第三章', title: '呼吸與排泄', path: 'elective3/ch3/', ready: true,
          desc: '動物的呼吸構造、人體的呼吸系統與呼吸運動、氣體的交換與運輸、含氮廢物與排泄構造的演化、人體泌尿系統與尿液的形成、排泄的調節與腎臟的恆定功能；含心智圖與 65 張學習卡', cover: 'elective3/ch3/assets/slides/slide01.jpg' },
        { no: '第四章', title: '神經內分泌與免疫', path: 'elective3/ch4/', ready: true,
          desc: '神經元與神經衝動、突觸與神經傳遞物質、人體的神經系統與反射、內分泌系統與激素的作用、激素的調節與恆定、先天免疫、後天免疫與免疫失調；含心智圖與 60 張學習卡', cover: 'elective3/ch4/assets/slides/slide01.jpg' },
        { no: '第五章', title: '生殖與胚胎發育', path: 'elective3/ch5/', ready: true,
          desc: '動物的生殖方式、人類的生殖系統與配子形成、生殖的激素調節、受精與著床、胚胎發育、胎盤分娩與生殖健康；含心智圖與 55 張學習卡', cover: 'elective3/ch5/assets/slides/slide01.jpg' }
      ]
    }
  ]
};
