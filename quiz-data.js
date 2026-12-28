// สร้างโดย make_mockup.py: ข้อความโจทย์ กติกา และตัวอย่างข้อมูล (ไม่มีเฉลย)
window.QUIZ = {
 "title": "Quiz: ข้อมูลประชาชน สถานศึกษา และคะแนน DSSI-Pre-Test",
 "rules": "<h3>กติกา</h3>\n<ul>\n<li>ข้อมูลทั้งหมดเป็นข้อมูลจำลอง เลขประจำตัวประชาชนเป็นเลขสมมติ (หลักตรวจสอบผิดโดยตั้งใจ)</li>\n<li>ทุกข้อตอบเป็น<b>จำนวนเต็ม</b></li>\n<li>&quot;แถวซ้ำ&quot; คือแถวที่เหมือนกันทุกคอลัมน์ ถ้าข้อไม่ได้บอกเป็นอย่างอื่น ให้ตัดแถวซ้ำของทุกตารางก่อน</li>\n<li>ทำความสะอาดคีย์ก่อนเชื่อม (เว้นแต่ข้อนั้นสั่งไม่ให้ทำ):</li>\n<ul>\n<li><code>citizen_id</code>: ตัดขีด <code>-</code> และช่องว่างออก</li>\n<li><code>school_id</code>: เป็นข้อความ 8 หลัก ถ้าสั้นกว่าให้เติมศูนย์ด้านหน้า</li>\n<li>ชื่อจังหวัด: ตัดช่องว่างหน้า-หลัง และตัดคำนำหน้า <code>จ.</code></li>\n</ul>\n<li>คะแนนที่เป็นช่องว่าง หรืออยู่นอกช่วง 0–100 ถือว่า<b>ไม่มีคะแนน</b> ไม่นำมาคำนวณ</li>\n<li>&quot;เชื่อมครบ 3 ตาราง&quot; = ผู้สอบที่ <code>citizen_id</code> อยู่ใน <code>people.csv</code> <b>และ</b> <code>school_id</code> อยู่ใน <code>schools.csv</code></li>\n</ul>",
 "files": [
  {
   "name": "people.csv",
   "label": "ประชาชน",
   "columns": [
    "citizen_id",
    "first_name",
    "last_name",
    "gender",
    "birth_date",
    "home_province"
   ],
   "rows": 3201,
   "head": [
    [
     "3686646042091",
     "ณัฐวุฒิ",
     "บัวเขียว",
     "ชาย",
     "1977-05-18",
     "ชัยภูมิ"
    ],
    [
     "3259528014296",
     "ณัฐธิดา",
     "แสนสุข",
     "หญิง",
     "1981-11-06",
     "เพชรบูรณ์"
    ],
    [
     "1450681051121",
     "ปิยะนุช",
     "บัวเขียว",
     "หญิง",
     "2009-07-17",
     "ขอนแก่น"
    ],
    [
     "1891477782180",
     "สุนิสา",
     "ดวงจันทร์",
     "หญิง",
     "2009-07-04",
     "ขอนแก่น"
    ],
    [
     "1470767598962",
     "พรทิพย์",
     "บุญมา",
     "หญิง",
     "2009-05-02",
     "ตรัง"
    ]
   ],
   "kb": 333
  },
  {
   "name": "schools.csv",
   "label": "สถานศึกษามัธยมในภาคอีสาน",
   "columns": [
    "school_id",
    "school_name",
    "province",
    "size",
    "affiliation"
   ],
   "rows": 201,
   "head": [
    [
     "00126514",
     "ดงบังวิทยาสรรค์",
     "นครราชสีมา",
     "กลาง",
     "สพม."
    ],
    [
     "00184684",
     "หัวนาพิทยาคม",
     "นครราชสีมา",
     "ใหญ่",
     "สพม."
    ],
    [
     "00130738",
     "เมืองเก่าพัฒนศึกษา",
     "นครราชสีมา",
     "ใหญ่",
     "สพม."
    ],
    [
     "00184764",
     "บ้านโนนพิทยาคม",
     "นครราชสีมา",
     "กลาง",
     "สพม."
    ],
    [
     "00131405",
     "บ้านโนนพิทยาคม",
     "นครราชสีมา",
     "เล็ก",
     "สพม."
    ]
   ],
   "kb": 21
  },
  {
   "name": "pretest.csv",
   "label": "คะแนน DSSI-Pre-Test",
   "columns": [
    "citizen_id",
    "school_id",
    "math",
    "science",
    "english",
    "thai"
   ],
   "rows": 2150,
   "head": [
    [
     "1183742529687",
     "00445342",
     "69",
     "44",
     "32",
     "32"
    ],
    [
     "1831716652391",
     "01795481",
     "59",
     "25",
     "55",
     "71"
    ],
    [
     "1286661478067",
     "00184684",
     "",
     "59",
     "69",
     "84"
    ],
    [
     "1450681051121",
     "1175298",
     "69",
     "66",
     "51",
     "73"
    ],
    [
     "1253269108159",
     "00396234",
     "44",
     "30",
     "32",
     "83"
    ]
   ],
   "kb": 75
  }
 ],
 "questions": [
  {
   "no": 1,
   "section": 1,
   "html": "<code>people.csv</code> มีกี่แถว (ไม่นับหัวตาราง)"
  },
  {
   "no": 2,
   "section": 1,
   "html": "<code>people.csv</code> มีแถวซ้ำ (เหมือนกันทุกคอลัมน์) ที่ต้องตัดกี่แถว"
  },
  {
   "no": 3,
   "section": 1,
   "html": "หลังตัดแถวซ้ำ <code>people.csv</code> มีกี่แถวที่ <code>citizen_id</code> เขียนแบบมีขีด <code>-</code>"
  },
  {
   "no": 4,
   "section": 1,
   "html": "หลังตัดแถวซ้ำและทำความสะอาดชื่อจังหวัด <code>schools.csv</code> มีสถานศึกษาใน<b>อุดรธานี</b> กี่แห่ง"
  },
  {
   "no": 5,
   "section": 1,
   "html": "หลังตัดแถวซ้ำ <code>pretest.csv</code> มีกี่แถวที่ <code>school_id</code> ยาวไม่ถึง 8 หลัก (ศูนย์นำหน้าหาย)"
  },
  {
   "no": 6,
   "section": 1,
   "html": "หลังตัดแถวซ้ำ คะแนนวิชา<b>ภาษาไทย</b> (<code>thai</code>) ใน <code>pretest.csv</code> เป็นช่องว่าง (ขาดสอบ) กี่แถว"
  },
  {
   "no": 7,
   "section": 1,
   "html": "หลังตัดแถวซ้ำ <code>pretest.csv</code> มีคะแนนที่อยู่นอกช่วง 0–100 กี่ค่า (นับทุกวิชารวมกัน)"
  },
  {
   "no": 8,
   "section": 2,
   "html": "เชื่อม <code>pretest.csv</code> กับ <code>people.csv</code> ด้วย <code>citizen_id</code> (หลังทำความสะอาดเลขและตัดแถวซ้ำทั้งสองตาราง) เก็บเฉพาะแถวที่จับคู่ได้ ได้กี่แถว"
  },
  {
   "no": 9,
   "section": 2,
   "html": "ถ้าเชื่อม <code>pretest.csv</code> กับ <code>people.csv</code> ด้วย <code>citizen_id</code> <b>โดยไม่ทำความสะอาดเลขใน people</b> (แต่ตัดแถวซ้ำแล้ว) จะได้กี่แถว"
  },
  {
   "no": 10,
   "section": 2,
   "html": "หลังเติมศูนย์นำหน้า <code>school_id</code> ให้ครบ 8 หลัก มีผู้สอบกี่คนที่ <code>school_id</code> <b>ไม่มี</b>ใน <code>schools.csv</code>"
  },
  {
   "no": 11,
   "section": 2,
   "html": "หลังเชื่อมครบ 3 ตาราง มีผู้สอบกี่คนที่จังหวัดของสถานศึกษา<b>ไม่ตรง</b>กับจังหวัดตามทะเบียนบ้าน"
  },
  {
   "no": 12,
   "section": 2,
   "html": "หลังเชื่อมครบ 3 ตาราง มีผู้สอบ<b>หญิง</b>ที่เรียนในสถานศึกษาของ<b>อุดรธานี</b> <b>และ</b>ได้คะแนนวิชา<b>ภาษาไทย</b> (<code>thai</code>) ตั้งแต่ 65 คะแนน กี่คน"
  },
  {
   "no": 13,
   "section": 2,
   "html": "ค่าเฉลี่ยคะแนนวิชา<b>ภาษาไทย</b> (<code>thai</code>) รายจังหวัด (ตามจังหวัดของสถานศึกษา) <b>อุดรธานี</b> อยู่อันดับที่เท่าไรใน 20 จังหวัด (สูงสุด = 1)"
  },
  {
   "no": 14,
   "section": 2,
   "html": "ใน <code>schools.csv</code> (ตัดแถวซ้ำแล้ว) มีสถานศึกษากี่แห่งที่<b>ไม่มีผู้สอบเลย</b>"
  },
  {
   "no": 15,
   "section": 2,
   "html": "ในสถานศึกษาที่มีผู้สอบที่มีคะแนนวิชา<b>ภาษาไทย</b> (<code>thai</code>) ตั้งแต่ 10 คน มีกี่แห่งที่ค่าเฉลี่ยคะแนนวิชานี้มากกว่า 62"
  }
 ],
 "cheat": "<h2>Cheat sheet: pandas สำหรับอ่าน ตรวจ และเชื่อมข้อมูล</h2>\n<pre><code>import pandas as pd</code></pre>\n<h3>อ่านไฟล์และดูภาพรวม</h3>\n<pre><code>df = pd.read_csv(&quot;file.csv&quot;, dtype=str)          # อ่านทุกคอลัมน์เป็นข้อความ (เลขศูนย์นำหน้าไม่หาย)\ndf = pd.read_csv(&quot;file.csv&quot;, dtype={&quot;id&quot;: str})  # เลือกบางคอลัมน์เป็นข้อความ\ndf.shape            # (จำนวนแถว, จำนวนคอลัมน์)\ndf.head(), df.info(), df.dtypes\ndf[&quot;col&quot;].unique(), df[&quot;col&quot;].nunique(), df[&quot;col&quot;].value_counts()</code></pre>\n<h3>ค่าว่างและแถวซ้ำ</h3>\n<pre><code>df.isna().sum()                    # จำนวนช่องว่างรายคอลัมน์\ndf[&quot;col&quot;].isna().sum()\ndf.duplicated().sum()              # แถวที่ซ้ำกับแถวก่อนหน้าทุกคอลัมน์\ndf = df.drop_duplicates()          # ตัดแถวซ้ำ (ทุกคอลัมน์)\ndf.duplicated(subset=[&quot;id&quot;]).sum() # ซ้ำเฉพาะคอลัมน์ id</code></pre>\n<h3>ข้อความและตัวเลข</h3>\n<pre><code>df[&quot;col&quot;].str.strip()                       # ตัดช่องว่างหน้า-หลัง\ndf[&quot;col&quot;].str.replace(&quot;-&quot;, &quot;&quot;, regex=False) # แทนที่ข้อความ\ndf[&quot;col&quot;].str.removeprefix(&quot;ABC&quot;)           # ตัดคำนำหน้า\ndf[&quot;col&quot;].str.zfill(8)                      # เติม 0 ด้านหน้าให้ครบ 8 ตัว\ndf[&quot;col&quot;].str.len()                         # ความยาวข้อความ\ndf[&quot;col&quot;].str.contains(&quot;x&quot;, regex=False)    # มีข้อความ x ไหม\npd.to_numeric(df[&quot;col&quot;], errors=&quot;coerce&quot;)   # แปลงเป็นตัวเลข (แปลงไม่ได้ = NaN)\ndf[&quot;col&quot;].between(0, 100)                   # อยู่ในช่วง (รวมขอบ)\ndf[&quot;col&quot;].where(cond)                       # ค่าที่ไม่ตรงเงื่อนไขกลายเป็น NaN</code></pre>\n<h3>กรองแถว</h3>\n<pre><code>df[df[&quot;a&quot;] &gt; 10]\ndf[(df[&quot;a&quot;] &gt; 10) &amp; (df[&quot;b&quot;] == &quot;x&quot;)]   # และ  (ใส่วงเล็บทุกเงื่อนไข)\ndf[(df[&quot;a&quot;] &gt; 10) | (df[&quot;b&quot;] == &quot;x&quot;)]   # หรือ\ndf[~df[&quot;a&quot;].isin(lst)]                  # ไม่อยู่ในรายการ\ndf[df[&quot;a&quot;] != df[&quot;b&quot;]]                  # เทียบสองคอลัมน์</code></pre>\n<h3>เชื่อมตาราง</h3>\n<pre><code>pd.merge(left, right, on=&quot;key&quot;, how=&quot;inner&quot;)     # เฉพาะที่จับคู่ได้\npd.merge(left, right, on=&quot;key&quot;, how=&quot;left&quot;)      # ทุกแถวของซ้าย\npd.merge(left, right, left_on=&quot;a&quot;, right_on=&quot;b&quot;, how=&quot;inner&quot;)\nm = pd.merge(left, right, on=&quot;key&quot;, how=&quot;outer&quot;, indicator=True)\nm[&quot;_merge&quot;].value_counts()                       # both / left_only / right_only</code></pre>\n<h3>สรุปตามกลุ่มและจัดอันดับ</h3>\n<pre><code>df.groupby(&quot;g&quot;)[&quot;x&quot;].mean()\ndf.groupby(&quot;g&quot;)[&quot;x&quot;].agg([&quot;mean&quot;, &quot;count&quot;])\ndf.groupby(&quot;g&quot;).agg(avg=(&quot;x&quot;, &quot;mean&quot;), n=(&quot;x&quot;, &quot;count&quot;))\ns.sort_values(ascending=False)\ns.rank(ascending=False)            # อันดับ (มากที่สุด = 1)\nround(x), round(x, 2)</code></pre>\n<h3>ข้อควรระวัง</h3>\n<ul>\n<li><code>count()</code> ไม่นับ NaN ส่วน <code>len()</code> และ <code>size()</code> นับทุกแถว</li>\n<li><code>mean()</code> ข้าม NaN ให้เอง</li>\n<li>เทียบข้อความต้องตรงทุกตัวอักษร รวมช่องว่าง</li>\n</ul>"
};
