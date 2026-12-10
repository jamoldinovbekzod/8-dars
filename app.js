//                                                         funksiyalar

// function

// function tuSum(son1 = 0, son2 = 0) {
//     console.log(son1 + son2);
// }
// tuSum(22, 10);
// tuSum(40, 40);
// tuSum(222);
// tuSum();

// //  expression

// const sayHello = function () {
//     console.log("expression");
// };
// sayHello();

// // arrow function

// const sayByeBye = () => {
//     console.log("arrow function");
// };
// sayByeBye();

// ===============================================

// function sekund(u, son = 60) {
//     console.log(u * son);
// };
// sekund(20);

//                                                              Vazifa

// 3.Funksiya butun son qabul qiladi. Funksiya ushbu butun
// sondan keyingi sonni qaytarsin.

// function nextInteger(int,) {
//     console.log(int+1);
// }
// nextInteger(0);
// nextInteger(9);
// nextInteger(-3);

// 4.Funskiya uchburchakning asosi va balandligini qabul qiladi.
// Funksiya uchburchakning yuzini hisoblab qaytarsin. Uchburchak yuzini topish formulasi: S = (asos * balandlik) / 2

// function uchburchakYuzi(asos, balandlik) {
//     console.log((S = (asos * balandlik) / 2));
// }
// uchburchakYuzi(3, 2);
// uchburchakYuzi(7, 4);
// uchburchakYuzi(10, 10);

// 5.Funksiya yoshni yil ko’rinishida qabul qiladi. ushbu funksiya
// yoshni kunlarda hisoblab natijani qaytarsin. Bir yil 365 kun deb
// oling.

// function ageToDays(age) {
//     console.log(age * 365);
// }
// ageToDays(65);
// ageToDays(0);
// ageToDays(20);

// 6.Quyidagi namunalarga muvofiq ravishda funksiyani tana
// qismini yozing.

// function kub(a) {
//     console.log(a ** 3);
// }
// kub(3);
// kub(5);
// kub(10);

// 7.Massivni ichidan birinchi elementini qaytaradigan funksiya
// yasang.

// function firstElement(arr) {
//     console.log(arr[0]);
// }
// firstElement([1, 2, 3]);
// firstElement([80, 5, 100]);
// firstElement([-500, 0, 50]);

// 8.Funksiya 2ta argument qabul qilsin. Ushbu funksiya birinchi
// qiymatning ikkinchi qiymat bilan ko’paytmasini qaytarsin.

// function power(x,y) {
//     console.log(x * y);
// }
// power(230, 10);
// power(110, 3);
// power(480, 20);

// 9.Soat ko’rinishida qiymat kiritilsa, sekundlarda qaytaradigan
// funksiya yasang.

// function hourToSekunds(hour) {
//     console.log(hour * 3600);
// }
// hourToSekunds(2);
// hourToSekunds(10);
// hourToSekunds(24);

// 10.Uchburchakning uchinchi tomonining eng uzun qiymatini
// qaytaradigan funksiya yasang.

// function uchinchiTomon(tomon1, tomon2) {
//     console.log((tomon1 + tomon2) - 1);
// }
// uchinchiTomon(8, 10);
// uchinchiTomon(5, 7);
// uchinchiTomon(9, 2);

// 11.Ikkita son argument sifatida kiritilsa, ushbu ikkala sonni birinchisini ikkinchisiga bo’lgandagi qoldiqni qaytarib beradigan
// funksiya yasang.

// function qoldiq(son1, son2) {
//     console.log(son1 % son2);
// }
// qoldiq(1, 3);
// qoldiq(3, 4);
// qoldiq(-9, 45);
// qoldiq(5, 5);

// 12.Turtburchakning bo’yi va eni berilsa uning yuzini hisoblab
// qaytaradigan funksiya yasang. Formula S = bo’yi * eni

// function turtburchakYuzi(boyi, eni) {
//     console.log(boyi * eni);
// }
// turtburchakYuzi(6, 7);
// turtburchakYuzi(20, 10);
// turtburchakYuzi(2, 9);

// 13.Funksiya “a” argument sifatida string ma’lumot qabul qiladi.
// ushbu funksiya “Something” stringiga ” ” bo’sh joy va “a”
// // stringini birlashtirib qaytarsin.

// function stringQoshish(a) {
//     const result = `Something ${a}`;
//     console.log(result);
//     return result;
// }
// stringQoshish("is better than nothing");
// stringQoshish("Bob Jane");
// stringQoshish("something");

// 14.Quyidagi namunalarga qaragan holatda funksiya yasang.

// function kvadrat(a) {
//     console.log(a ** 2);

// }
// kvadrat(5);
// kvadrat(9);
// kvadrat(100);

// 15.Funksiya raqam qabul qiladi. Agar ushbu raqam 0dan kichik
// yoki teng bo’lsa funksiya rost qaytarsin aks holda yolg’on.

// function noldan(raqam) {
//     if (raqam <= 0) {
//         console.log("true");
//     } else {
//         console.log("false");
// }
// }
// noldan(5);

// 16.Funksiya ko’p burchakli shaklning burchaklar sonini qabul
// qiladi. Natijada funksiya ushbu shaklning ichki burchaklar
// yig’indisini qaytarsin. Formula (n - 2) x 180

// function ichkiBurchaklar(n) {
//     console.log((n - 2)*180);
// }

// ichkiBurchaklar(3);

// 17.Basketbol o’yinida ikki ochkolik va uch ochkolik gollar
// mavjud. Agar funksiya 1-argument sifatida ikki ochkolik gollar
// sonini va 2-argument sifatida uch ochkolik gollar sonini qabul
// qilsa, jamoaning jami ochkosini qaytaradigan funksiya yasang.

// function ochkolar(x, y) {
//     const jamiOchko = x * 2 + y * 3;
//     console.log(jamiOchko);
//     return jamiOchko;
// }
// ochkolar(1, 1);
// ochkolar(7, 5);
// ochkolar(3, 4);

// 18.Quyidagi namunalarni kuzatgan holda unga muvofiq
// funksiya yasang.
// function nameString(name) {
//    const result = name.concat("Edabit");
//    console.log(result);
//    return result;
// }
// nameString("Mubashir");
// nameString("Matt");
// nameString("javaScript");

// 19.Ikkita son kiritilsa, agar ularning yig’indisi 100dan kichkina
// bo’lsa rost, katta bo’lsa yolg’on qiymat qaytaradigan funksiya
// yasang.

// function ikkitaSon(x,y) {
//     let yigindi = x + y;
//     console.log("yigindi:", yigindi);
//     if (yigindi < 100) {
//         console.log("true");
//     } else {
//          console.log("false");
//     }
// }
// ikkitaSon(22, 15);

// 21.Fermada turli xildagi hayvonlar mavjud. Shunday funksiya
// yasangki, ushbu funksiya jami fermadagi hayvonlar oyoqlari
// nechta ekanligini hisoblab qaytarsin. Bunda funksiya birinchi
// argument sifatida tovuqlar sonini, ikkinchi argument sifatida
// qo’ylarni va uchinchi argument sifatida sigirlarning sonini
// qabul qiladi.

// function oyoqlar(tovuq, qoy, sigir) {

//     return tovuq * 2 + qoy * 4 + sigir * 4;

// }
// console.log(oyoqlar(2, 3, 5));

// 22.Javascriptda “&&” matiqiy operatori mavjud. Ushbu operator ikkita mantiqiy ifoda qabul qiladi. Quyidagi namunaga
// muvofiq keladigan funskiya yasang. Ushbu operatordan foydalangan holda!

// function and(x, y) {
//     if ((x === true) && (y === true)) {
//         console.log("true");
//     } else {
//         console.log("false");
//     }
// }
// and(true, false);
// and(false, true);
// and(true, true);

// 23.Funksiya 2ta son qiymat qabul qiladi. Agar 1-son 2-songa
// teng bo’lsa rost, aks holda yolg’on qiymat qaytsin. Bunda ikkala
// qiymatning ma’lumot turi bir xil bo’lsin.

// function tengMi(x, y) {
//     if (x === y) {
//         console.log("true");
//     } else {
//         console.log("false");
//     }
// }
// tengMi(4, 8);
// tengMi(2, 2);

// 24.Futbolda ochkoni hisoblaydigan funksiya yasang. Bunda
// funksiya yutishlar soni, duranglar soni va mag’lubiyatlar sonini
// qabul qiladi. 1ta yutish = 3 ochko, 1ta durang = 1 ochko, 1ta
// mag’lubiyat = 0 ochko hisoblanadi.

// function futbolOchko(yutishlar, duranglar, maglubiyatlar) {
//     return futbolOchko = yutishlar * 3 + duranglar * 1 + maglubiyatlar * 0;
// }
// console.log(futbolOchko(3, 4, 2));

// 25.Funskiya soatlar va minutlarni argument sifatida qabul
// qiladi. Ushbu funkisya soatlar va minutlarni sekundga o’girib
// ularning yig’indisini qaytarsin.

// function sekundlar(soat, minut) {
//     return sekundlar = soat * 3600 + minut * 60;
// }
// console.log(sekundlar(1, 3));

// 26.Quyidagi namunalarni kuzatgan holda funksiya yasang.

// function fun(a) {
//     if (a <= 1) {
//         return false;
//     }

//     for (let i = 2; i < a; i++) {
//         if (a % i === 0) {
//             return false;
//         }
//     }

//     return true;
// }

// console.log(fun(4));
// console.log(fun(9));
// console.log(fun(7));

// 27.Funskiay 2ta istalgan turdagi qiymatlar qabul qiladi. Agar
// ushbu 2ta qiymat ham qiymat jihatidan ham ma’lumot turi
// jihatidan teng bo’lsa rost, aks holda funkisya yolg’on qiymat
// qaytarsin.

// function tengMi(x, y) {
//     if (x === y) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(tengMi(1, true));
// console.log(tengMi(0, "0"));
// console.log(tengMi(1, 1));

// 28.Funksiya boolean qiymat qabul qiladi. Ushbu funksiya
// boolean qiymatni stringga o’girib qaytarib bersin.

// function booleanToString(bool) {
//     return bool.toString();
// }
// console.log(booleanToString(true));

// 29.Arrow funksiyasini yarating ushbu funksiya shunchaki
// berilgan qiymatni qaytarsin.

// const arrowFunc = (a) => {
//     return a;
// }
// console.log(arrowFunc(3));
// console.log(arrowFunc("3"));
// console.log(arrowFunc(true));

// 30.Framelar sonini hisoblaydigan funksiya yarating.
// Frame bu sekundda necha marta ko’rinishlar soni aylanishi.
// Funksiya minutlar va 1 sekundda nechta framelar soni aylanishini argument sifatida qabul qiladi.
// Funksiya jami framelar sonini qaytarsin.

// function frameSoni(minut, frame) {
//     return frameSoni = minut * 60 * frame;
// }
// console.log(frameSoni(10, 25));

// 31.Oddiy matematik amallar ketma-ketligi string ko’rinishida
// funksiyaga argument sifatida beriladi. Ushbu funksiya matematik ifodani bajarib natijani qaytarsin.

// function calc(str) {
//     return
// }
// console.log(calc("23+4"));

// 32.Shunday funksiya yasangki, unda 2ta butun son argument
// qilib beriladi. Agar ushbu sonlardan birontasi 10ga teng bo’lsa
// yoki ularning yig’indisi 10ga teng bo’lsa funksiya rost qiymat
// qaytaradi. Aks hold yolg’on.

// function teng10(x, y) {
//     let yigindi = x + y;
//     if (x === 10 || y === 10 || yigindi === 10) {
//         console.log("true");
//     } else {
//         console.log("false");
//     }
// }
// teng10(9, 10);
// teng10(9, 9);
// teng10(1, 9);

// 33.Mashina kilometriga 10litr benzin ichadi. Mashina doim
// yo’lga chiqishdan oldin kamida 100litr benzin bilan chiqadi.
// Agar masofa funksiyaga argument sifatida berilsa, ushbu masofaga chiqish uchun Mashina necha litr benzin bilan chiqishi
// keraglini funksiya qaytarib bersin.

// function litrMasofa(km) {
//     let litr = km * 10;
//     return Math.max(litr, 100);
// }
// console.log(litrMasofa(15));
// console.log(litrMasofa(23.5));

// 34.Quyidagi namunaga nazar tashlagan holda funksiya yasang.

// function fun(x, y) {
//     if (x > y) {
//         console.log(x);
//     } else if (x < y) {
//         console.log(y);
//     }
// }
// fun(3, 7);
// fun(-1, 0);

// 35.Funksiya 2ta argument berilsa, funksiya anashu 2ta argumentdan iborat massiv qaytarsin.

// function arr(x, y) {
// }

// 36.Funksiyaga 2ta argument sifatida string ko’rinishidagi ma’lumotlar beriladi.
// Agar ushbu ikkala stringdagi belgilar soni bir birinikiga teng bo’lsa funksiya rost qiymat qaytarsin, aks hold
// yolg’on.

// function tengStrings(str1, str2) {
//     if (str1.length === str2.length) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(tengStrings("AB", "CD"));
// console.log(tengStrings("hello", "edabit"));
// console.log(tengStrings("ABC", "DE"));

// 37.Shunday funksiya yasangki, unga string argument qilib
// beriladi, agar ushbu string bo’sh bo’lsa funksiya true qaytaradi,
// aks holda false.

// function boshStr(str) {
//     if (str === "") {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(boshStr(""));
// console.log(boshStr(" "));

// 38.Shunday funksiya yasang.Unda butun son argument qilib
// beriladi. Agar ushbu butun son 5ga bo’linsa, funksiya true
// qaytarsin, aks holda false.

// function bolinsin5(son) {
//     if (son % 5 == 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(bolinsin5(5));
// console.log(bolinsin5(37));

// 39.Shunday funksiya yasang.Unda butun son argument qilib
// beriladi. Agar ushbu butun son 100ga bo’linsa, funksiya true
// qaytarsin, aks holda false.


// function bolinsin100(son) {
//     if (son % 100 == 0) {
//         return true;
//     } else {
//         return false;
//     }
// }

// console.log(bolinsin100(500));
// console.log(bolinsin100(250));

// 40.Shunday funksiya yasangki, ushbu funksiya stringni ichida
// nechta belgi borligini aytsin.Bunda length propertisidan foydalanmang
//  va rekursiv funksiya ishlating.



