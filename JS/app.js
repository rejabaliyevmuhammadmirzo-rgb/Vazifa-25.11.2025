// ###############################
// ####### 1-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// sentence: "The quick brown fox jumps over the lazy dog"
// Siz sentence ni so'zlarga bo'ling (split),
// har bir so'zning birinchi belgisini olib (charAt),
// ularni birlashtirib akronim qilib (join) string ga o'tkazing.
// getAcronym nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. split(" ") yordamida so'zlarga bo'ling.
// 2. map() yordamida charAt(0) bilan birinchi belgisini oling.
// 3. join("") bilan akronim string ga o'tkazing.
// function getAcronym(sentence) {
//     let words = sentence.split(" ");
//     let firstLetters = words.map(function(word) {
//         return word.charAt(0);
//     });
//     let acronym = firstLetters.join("");
//     return acronym;
// }   
// let sentence = "The quick brown fox jumps over the lazy dog";
// let result = getAcronym(sentence);
// console.log(result); 

// ###############################
// ####### 2-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// data massivida har bir element: { name: "Ali", value: "123abc456" }
// Siz value dan faqat raqamlarni chiqaring (replace() + regex yoki filter),
// raqamlarni Number ga o'tkazing (parseInt),
// va {name, numericValue} formatida qaytaring.
// extractNumbers nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida value dan raqamlarni chiqaring (replace(/[a-z]/g, "")).
// 2. parseInt() bilan Number ga o'tkazing.
// 3. {name, numericValue} formatida massiv qaytaring.
//
// Ishlatiladigan metodlar: map(), replace() + regex, parseInt(), Object literal.
// INPUT (misol):
// const data35 = [
//   { name: "Ali", value: "123abc456" },
//   { name: "Gulsara", value: "789xyz012" },
// ];
// function extractNumbers(data) {
//     return data.map(function(item) {
//         let numericString = item.value.replace(/[a-z]/g, "");
//         let numericValue = parseInt(numericString);
//         return { name: item.name, numericValue: numericValue };
//     });
// }

// const data35 = [
//   { name: "Ali", value: "123abc456" },
//   { name: "Gulsara", value: "789xyz012" },
// ];
// const result35 = extractNumbers(data35);
// console.log(result35);


// ###############################
// ####### 36-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// colors massivi: ["red", "blue", "green", "red", "blue", "red"]
// Siz massivdan unique ranglarni oling (Set, Array.from),
// har bir rangni uppercase ga o'tkazing (map, toUpperCase),
// va ", " bilan birlashtirib string ga o'tkazing (join).
// getUniqueColors nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. Set() yordamida unique ranglarni oling.
// 2. Array.from() bilan massivga o'tkazing.
// 3. map() yordamida toUpperCase() qilib o'zgartiring.
// 4. join(", ") bilan string ga o'tkazing.
//
// Ishlatiladigan metodlar: Set, Array.from(), map(), toUpperCase(), join().
// INPUT (misol):
// const colors36 = ["red", "blue", "green", "red", "blue", "red"];
// function getUniqueColors(colors) {
//     let uniqueColors = Array.from(new Set(colors));
//     let uppercasedColors = uniqueColors.map(function(color) {
//         return color.toUpperCase();
//     });
//     return uppercasedColors.join(", ");
// }
// const result36 = getUniqueColors(colors36);
// console.log(result36); 

// ###############################
// ####### 37-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// transactions massivida har bir tranzaksiya: { amount: "50.99$", date: "2024-11-15" }
// Siz amount dan "$" belgisini olib tashlang (replace),
// float soniga o'tkazing (parseFloat),
// barcha transaktsiyalarning summasi hisoblang (reduce),
// va natijani toFixed(2) bilan qaytaring.
// getTotalAmount nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida "$" belgisini olib tashing (replace("$", "")).
// 2. map() yordamida parseFloat() qilib float soniga o'tkazing.
// 3. reduce() yordamida summani hisoblang.
// 4. toFixed(2) bilan formatla.
//
// Ishlatiladigan metodlar: map(), replace(), parseFloat(), reduce(), toFixed().
// INPUT (misol):
// const transactions37 = [
//   { amount: "50.99$", date: "2024-11-15" },
//   { amount: "100.50$", date: "2024-11-16" },
//   { amount: "75.25$", date: "2024-11-17" },
// ];
// function getTotalAmount(transactions) {
//     let amounts = transactions.map(function(tx) {
//         return parseFloat(tx.amount.replace("$", ""));
//     });
//     let total = amounts.reduce(function(acc, curr) {
//         return acc + curr;
//     }, 0);
//     return total.toFixed(2);
// }
// const result37 = getTotalAmount(transactions37);
// console.log(result37 + "$");

// ###############################
// ####### 38-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// message: "   hello   world   javascript   "
// Siz message ni trim() qilib bo'sh joylarni olib tashing,
// so'zlarga bo'ling (split),
// har bir so'z orasidan bo'sh joylarni olib tashlang (filter yoki map),
// va qayta birlashtirib (join) string ga o'tkazing.
// cleanMessage nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. trim() yordamida boshlash va tugadagi bo'sh joylarni olib tashing.
// 2. split(/\s+/) yordamida bir yoki undan ortiq bo'sh joylarni bo'ling.
// 3. join(" ") bilan qayta birlashtirib string ga o'tkazing.
//
// Ishlatiladigan metodlar: trim(), split() + regex, join().
// INPUT (misol):
// const message38 = "   hello   world   javascript   ";
// function cleanMessage(message) {
//     let trimmedMessage = message.trim();
//     let words = trimmedMessage.split(/\s+/);
//     return words.join(" ");
// }
// const result38 = cleanMessage(message38);
// console.log(result38);

// ###############################
// ####### 39-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// products massivida har bir mahsulot: { name: "Laptop", tags: "electronics,computers" }
// tags string ko'rinishida bo'ladi, vergul bilan ajralgan.
// Siz har bir mahsulot uchun tags ni ajrating (split),
// harbitada "electronics" tag borligini tekshiring (includes),
// va faqat "electronics" tag bo'lgan mahsulotlarni filtrlang.
// getElectronicsProducts nomli funksiya yozing (har bir mahsulot 1 marta).
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida tags.split(",") qilib ajrating.
// 2. filter() yordamida tags.includes("electronics") shartini tekshiring.
// 3. filtered mahsulotlarni qaytaring.
//
// Ishlatiladigan metodlar: map(), split(), filter(), includes().
// INPUT (misol):
// const products39 = [
//   { name: "Laptop", tags: "electronics,computers" },
//   { name: "Desk", tags: "furniture,office" },
//   { name: "Monitor", tags: "electronics,displays" },
// ];
// function getElectronicsProducts(products) {
//     return products.filter(function(product) {
//         let tagsArray = product.tags.split(",");
//         return tagsArray.includes("electronics");
//     });
// }
// const result39 = getElectronicsProducts(products39);
// console.log(result39);


// ###############################
// ####### 40-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// usernames massivi: ["Ali1991", "Gulsara2000", "Mirjon1985"]
// Siz username lardan faqat harf qismini ajrating (replace() + regex),
// har biriga " (born: " va birth yilini qo'shib (template string),
// va "; " bilan birlashtirib string ga o'tkazing (join).
// formatUserProfiles nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida replace(/[0-9]/g, "") qilib raqamlarni olib tashing.
// 2. map() yordamida raqamlarni ajratib birth year ni toping.
// 3. map() yordamida "Name (born: YEAR)" formatida template string yarating.
// 4. join("; ") bilan string ga o'tkazing.
//
// Ishlatiladigan metodlar: map(), replace() + regex, match() yoki slice(), concat(), join().
// INPUT (misol):
// const usernames40 = ["Ali1991", "Gulsara2000", "Mirjon1985"];
// function formatUserProfiles(usernames) {
//     let profiles = usernames.map(function(username) {
//         let name = username.replace(/[0-9]/g, "");
//         let birthYear = username.match(/[0-9]{4}/)[0];
//         return `${name} (born: ${birthYear})`;
//     });
//     return profiles.join("; ");
// }
// const result40 = formatUserProfiles(usernames40);
// console.log(result40);

// ###############################
// ####### 41-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// items massivida: [{ value: 10 }, { value: 20 }, { value: 30 }]
// Siz barcha value larni 2 ga ko'paytiring (map),
// faqat 30 dan katta bo'lganlarni filtrlang (filter),
// va ularning summasi hisoblang (reduce).
// filterAndSum nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida har value ni 2 ga ko'paytiring.
// 2. filter() yordamida value > 30 shartini tekshiring.
// 3. reduce() yordamida summani hisoblang.
//
// Ishlatiladigan metodlar: map(), filter(), reduce().
// INPUT (misol):
// const items41 = [{ value: 10 }, { value: 20 }, { value: 30 }];
// function filterAndSum(items) {
//     let doubledValues = items.map(function(item) {
//         return item.value * 2;
//     });
//     let filteredValues = doubledValues.filter(function(value) {
//         return value > 30;
//     });
//     let sum = filteredValues.reduce(function(acc, value) {
//         return acc + value;
//     }, 0);
//     return sum;
// }
// const result41 = filterAndSum(items41);
// console.log(result41);

// ###############################
// ####### 42-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// data massivida: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// Siz toq sonlarni toping (filter, modulo),
// har biriga 10 qo'shing (map),
// va yangi massivni qaytaring.
// addTenToOddNumbers nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. filter() yordamida n % 2 !== 0 shartini tekshiring (toq sonlar).
// 2. map() yordamida har songa 10 qo'shing.
// 3. yangi massivni qaytaring.
//
// Ishlatiladigan metodlar: filter(), map().
// INPUT (misol):
// const data42 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// function addTenToOddNumbers(data) {
//     let oddNumbers = data.filter(function(n) {
//         return n % 2 !== 0;
//     });
//     let updatedNumbers = oddNumbers.map(function(n) {
//         return n + 10;
//     });
//     return updatedNumbers;
// }
// const result42 = addTenToOddNumbers(data42);
// console.log(result42);
    
// ###############################
// ####### 43-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// teams massivida har bir jamoaviy: { name: "TeamA", members: ["Ali", "Gulsara", "Mirjon"] }
// Siz barcha a'zolarni alohida massivga chiqaring (flatMap),
// har biriga " - TeamName" suffix qo'shing (map),
// va qo'sh vergul bilan birlashtirib (join) string ga o'tkazing.
// getTeamRoster nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. flatMap() yordamida har jamoaning a'zolarini loop qiling.
// 2. map() yordamida har a'zoga " - TeamName" suffix qo'shing.
// 3. join(", ") bilan string ga o'tkazing.
//
// Ishlatiladigan metodlar: flatMap(), map(), concat(), join().
// INPUT (misol):
// const teams43 = [
//   { name: "TeamA", members: ["Ali", "Gulsara"] },
//   { name: "TeamB", members: ["Mirjon", "Oksana", "Rustam"] },
// ];
// function getTeamRoster(teams) {
//     let roster = teams.flatMap(function(team) {
//         return team.members.map(function(member) {
//             return member + " - " + team.name;
//         });
//     });
//     return roster.join(", ");
// }
// const result43 = getTeamRoster(teams43);
// console.log(result43);

// ###############################
// ####### 44-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// text: "hello-world-javascript"
// Siz text ni "-" bo'yicha bo'ling (split),
// har bir so'zning birinchi harfini katta qilib (map, charAt, toUpperCase),
// qayta birlashtirib (join) string ga o'tkazing (bo'shliqsiz).
// toCamelCase nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. split("-") yordamida so'zlarga bo'ling.
// 2. map() yordamida har so'z uchun: charAt(0).toUpperCase() + slice(1).
// 3. join("") bilan qayta birlashtirib string ga o'tkazing.
//
// Ishlatiladigan metodlar: split(), map(), charAt(), toUpperCase(), slice(), join().
// INPUT (misol):
// const text44 = "hello-world-javascript";
// function toCamelCase(text) {
//     let words = text.split("-");
//     let capitalizedWords = words.map(function(word) {
//         return word.charAt(0).toUpperCase() + word.slice(1);
//     });
//     return capitalizedWords.join("");
// }
// const result44 = toCamelCase(text44);
// console.log(result44);

// ###############################
// ####### 45-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// scores massivi: [85, 92, 78, 95, 88, 76, 90, 87]
// Siz 80 dan katta bo'lgan baholarni filtrlang (filter),
// ularning o'rtachasini hisoblang (reduce),
// va natijani toFixed(2) bilan qaytaring.
// getAverageHighScores nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. filter() yordamida score > 80 shartini tekshiring.
// 2. reduce() yordamida summani hisoblang, keyin length ga bo'ling.
// 3. toFixed(2) bilan formatla.
//
// Ishlatiladigan metodlar: filter(), reduce(), toFixed().
// INPUT (misol):
// const scores45 = [85, 92, 78, 95, 88, 76, 90, 87];
// function getAverageHighScores(scores) {
//     let highScores = scores.filter(function(score) {
//         return score > 80;
//     });
//     let total = highScores.reduce(function(acc, score) {
//         return acc + score;
//     } , 0);
//     let average = total / highScores.length;
//     return average.toFixed(2);
// }
// const result45 = getAverageHighScores(scores45);
// console.log(result45);

// ###############################
// ####### 46-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// data massivida: ["apple", "BANANA", "ChErRy", "date"]
// Siz barcha so'zlarni lowercase ga o'tkazing (map, toLowerCase),
// birinchi harfini katta qilib (map, charAt, toUpperCase),
// va " - " bilan birlashtirib (join) string ga o'tkazing.
// formatWords nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida toLowerCase() qilib o'zgartiring.
// 2. map() yordamida charAt(0).toUpperCase() + slice(1) qilib formatlang.
// 3. join(" - ") bilan string ga o'tkazing.
//
// Ishlatiladigan metodlar: map(), toLowerCase(), charAt(), toUpperCase(), slice(), join().
// INPUT (misol):
// const data46 = ["apple", "BANANA", "ChErRy", "date"];
// function formatWords(data) {
//     let lowercasedWords = data.map(function(word) {
//         return word.toLowerCase();
//     });
//     let formattedWords = lowercasedWords.map(function(word) {
//         return word.charAt(0).toUpperCase() + word.slice(1);
//     });
//     return formattedWords.join(" - ");
// }
// const result46 = formatWords(data46);
// console.log(result46);

// ###############################
// ####### 47-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// inventory massivida har bir mahsulot: { sku: "ITEM-001", qty: 50 }
// Siz SKU lardan raqamli qismini ajrating (split, substring, slice),
// raqam bo'lgan qismini Number ga o'tkazing (parseInt),
// va qty bilan qo'shib (map), {sku, total} formatida qaytaring.
// adjustInventory nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida SKU dan raqam qismini ajrating (split("-")[1] yoki slice(-3)).
// 2. parseInt() bilan Number ga o'tkazing.
// 3. qty bilan qo'shib, {sku, total: qty + skuNumber} formatida yarating.
//
// Ishlatiladigan metodlar: map(), split(), parseInt(), slice(), Object literal.
// INPUT (misol):
// const inventory47 = [
//   { sku: "ITEM-001", qty: 50 },
//   { sku: "ITEM-005", qty: 30 },
//   { sku: "ITEM-010", qty: 20 },
// ];
// function adjustInventory(inventory) {
//     return inventory.map(function(item) {
//         let skuNumber = parseInt(item.sku.split("-")[1]);
//         let total = item.qty + skuNumber;
//         return { sku: item.sku, total: total };
//     });
// }
// const result47 = adjustInventory(inventory47);
// console.log(result47);

// ###############################
// ####### 48-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// names massivi: ["Alice", "Bob", "Charlie", "David", "Eve"]
// Siz nomi 4 dan katta bo'lgan nomlarni filtrlang (filter, length),
// ularni uppercase ga o'tkazing (map, toUpperCase),
// va "Mr/Ms: " prefix bilan birlashtirib (join) string ga o'tkazing.
// getLongNames nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. filter() yordamida name.length > 4 shartini tekshiring.
// 2. map() yordamida toUpperCase() qilib o'zgartiring.
// 3. map() yordamida "Mr/Ms: " prefix qo'shing.
// 4. join(", ") bilan string ga o'tkazing.
//
// Ishlatiladigan metodlar: filter(), map(), toUpperCase(), concat(), join(), length.
// INPUT (misol):
// const names48 = ["Alice", "Bob", "Charlie", "David", "Eve"];
// function getLongNames(names) {
//     let longNames = names.filter(function(name) {
//         return name.length > 4;
//     });
//     let uppercasedNames = longNames.map(function(name) {
//         return name.toUpperCase();
//     });
//     let prefixedNames = uppercasedNames.map(function(name) {
//         return "Mr/Ms: " + name;
//     });
//     return prefixedNames.join(", ");
// }
// const result48 = getLongNames(names48);
// console.log(result48);

// ###############################
// ####### 49-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// text: "The quick brown fox, jumps over. the lazy dog!"
// Siz matndan barcha punctuation belgilarini olib tashlang (replace() + regex),
// so'zlarga bo'ling (split),
// va { word, length } formatida massiv qaytaring.
// getWordsWithLength nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. replace(/[.,!?]/g, "") yordamida punctuation belgilarini olib tashing.
// 2. split(" ") yordamida so'zlarga bo'ling.
// 3. map() yordamida { word, length } objektlar yarating.
// 4. filter() bilan bo'sh so'zlarni olib tashing.
//
// Ishlatiladigan metodlar: replace() + regex, split(), map(), filter(), length, Object literal.
// INPUT (misol):
// const text49 = "The quick brown fox, jumps over. the lazy dog!";
// function getWordsWithLength(text) {
//     let cleanedText = text.replace(/[.,!?]/g, "");
//     let words = cleanedText.split(" ");
//     let wordsWithLength = words
//         .filter(function(word) {
//             return word.length > 0;
//         })
//         .map(function(word) {
//             return { word: word, length: word.length };
//         });
//     return wordsWithLength;
// }
// const result49 = getWordsWithLength(text49);
// console.log(result49);

// ###############################
// ####### 50-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// products massivida har bir mahsulot: { name: "Laptop", price: 999, discount: 10 }
// Siz har bir mahsulot uchun final price ni hisoblang (price - (price * discount / 100), map),
// faqat final price 500 dan katta bo'lgan mahsulotlarni filtrlang,
// va {name, finalPrice} formatida qaytaring.
// getDiscountedPrices nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida finalPrice = price * (1 - discount / 100) hisoblang.
// 2. filter() yordamida finalPrice > 500 shartini tekshiring.
// 3. {name, finalPrice} formatida massiv qaytaring.
//
// Ishlatiladigan metodlar: map(), filter(), Object literal, toFixed().
// INPUT (misol):
// const products50 = [
//   { name: "Laptop", price: 999, discount: 10 },
//   { name: "Mouse", price: 25, discount: 20 },
//   { name: "Monitor", price: 400, discount: 5 },
//   { name: "Keyboard", price: 150, discount: 30 },
// ];
// function getDiscountedPrices(products) {
//     let productsWithFinalPrice = products.map(function(product) {
//         let finalPrice = product.price * (1 - product.discount / 100);
//         return { name: product.name, finalPrice: parseFloat(finalPrice.toFixed(2)) };
//     });
//     let filteredProducts = productsWithFinalPrice.filter(function(product) {
//         return product.finalPrice > 500;
//     });
//     return filteredProducts;
// }
// const result50 = getDiscountedPrices(products50);
// console.log(result50);

// =====================================================
// DAVOM ETUVCHI MASALALAR (51-100)
// =====================================================

// ###############################
// ####### 51-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// addresses massivida har bir manzil:
// { country: "Uzbekistan", city: "Tashkent", street: "Lenin St." }
// Siz manzillarni "Country - City - Street" formatida string ga o'tkazing (map, Object.values, join),
// barcha manzillarni "; " bilan birlashtirib (join) string ga o'tkazing.
// formatAddresses nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida Object.values() qilib barcha qiymatlarni oling.
// 2. map() yordamida join(" - ") qilib formatla.
// 3. join("; ") bilan barcha manzillarni birlashtirig.
//
// Ishlatiladigan metodlar: map(), Object.values(), join().
// INPUT (misol):
// const addresses51 = [
//   { country: "Uzbekistan", city: "Tashkent", street: "Lenin St." },
//   { country: "Kazakhstan", city: "Almaty", street: "Abaya Ave." },
// ];

// function formatAddresses(addresses) {
//     let formattedAddresses = addresses.map(function(address) {
//         let values = Object.values(address);
//         return values.join(" - ");
//     });
//     return formattedAddresses.join("; ");
// }

// const result51 = formatAddresses(addresses51);
// console.log(result51);


// ###############################
// ####### 52-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// numbers massivi: [5, 12, 8, 3, 9, 15, 6, 2]
// Siz 10 dan katta bo'lgan sonlarni toping (filter),
// ularni 3 ga bo'ling (map),
// va barcha natijalarning summasi hisoblang (reduce).
// Natijani toFixed(2) bilan qaytaring.
// calculateDividedSum nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. filter() yordamida n > 10 shartini tekshiring.
// 2. map() yordamida har sonni 3 ga bo'ling.
// 3. reduce() yordamida summani hisoblang.
// 4. toFixed(2) bilan formatla.
//
// Ishlatiladigan metodlar: filter(), map(), reduce(), toFixed().
// INPUT (misol):
// const numbers52 = [5, 12, 8, 3, 9, 15, 6, 2];
// function calculateDividedSum(numbers) {
//     let filteredNumbers = numbers.filter(function(n) {
//         return n > 10;
//     });
//     let dividedNumbers = filteredNumbers.map(function(n) {
//         return n / 3;
//     });
//     let sum = dividedNumbers.reduce(function(acc, n) {
//         return acc + n;
//     }, 0);
//     return sum.toFixed(2);
// }
// const result52 = calculateDividedSum(numbers52);
// console.log(result52);

// ###############################
// ####### 53-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// data massivida: [{ id: 1, active: true }, { id: 2, active: false }, { id: 3, active: true }]
// Siz faqat active === true bo'lgan elementlarni toping (filter),
// ularning id larini olib (map),
// va "ID: " prefix bilan birlashtirib (join) string ga o'tkazing.
// getActiveIds nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. filter() yordamida active === true shartini tekshiring.
// 2. map() yordamida id larni olib "ID: " prefix bilan format qiling.
// 3. join(" | ") bilan string ga o'tkazing.
//
// Ishlatiladigan metodlar: filter(), map(), concat(), join().
// INPUT (misol):
// const data53 = [
//   { id: 1, active: true },
//   { id: 2, active: false },
//   { id: 3, active: true },
// ];
// function getActiveIds(data) {
//     let activeItems = data.filter(function(item) {
//         return item.active === true;
//     });
//     let formattedIds = activeItems.map(function(item) {
//         return "ID: " + item.id;
//     });
//     return formattedIds.join(" | ");
// }
// const result53 = getActiveIds(data53);
// console.log(result53);


// ###############################
// ####### 54-MASALA ############
// ###############################
//
// =====================================================
// MASALA SHARTI:
// emails massivi: ["Ali@EXAMPLE.COM", "Gulsara@TEST.ORG", "Mirjon@DEMO.NET"]
// Siz barcha email larni lowercase ga o'tkazing (map, toLowerCase),
// "@" dan oldingi qismni ajrating (map, split, [0]),
// va ularni tagma-tag qilib (join) string ga o'tkazing.
// getUsernames nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida toLowerCase() qilib o'zgartiring.
// 2. map() yordamida split("@")[0] qilib username ni oling.
// 3. join(", ") bilan string ga o'tkazing.
//
// Ishlatiladigan metodlar: map(), toLowerCase(), split(), join().
// INPUT (misol):
// const emails54 = ["Ali@EXAMPLE.COM", "Gulsara@TEST.ORG", "Mirjon@DEMO.NET"];
// function getUsernames(emails) {
//     let lowercasedEmails = emails.map(function(email) {
//         return email.toLowerCase();
//     });
//     let usernames = lowercasedEmails.map(function(email) {
//         return email.split("@")[0];
//     });
//     return usernames.join(", ");
// }
// const result54 = getUsernames(emails54);
// console.log(result54);