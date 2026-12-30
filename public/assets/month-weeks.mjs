// Shared by the static guides and the interactive weather tool.
export const guides={
  1:["Tammikuu","tammikuussa",18],
  2:["Helmikuu","helmikuussa",18],
  3:["Maaliskuu","maaliskuussa",20],
  4:["Huhtikuu","huhtikuussa",22],
  5:["Toukokuu","toukokuussa",25],
  6:["Kesäkuu","kesakuussa",30],
  9:["Syyskuu","syyskuussa",28],
  10:["Lokakuu","lokakuussa",25],
  11:["Marraskuu","marraskuussa",20]
};
export const lastStart=m=>new Date(Date.UTC(2027,m,0)).getUTCDate()-6;
export const guideUrl=m=>"/artikkelit/espanja-"+guides[m][1]+"/";

export const autumnSlots = {10:["18-25","25-25","18-20","25-20"],11:["1-20-sade","24-20-sade","1-20","24-20"]};
