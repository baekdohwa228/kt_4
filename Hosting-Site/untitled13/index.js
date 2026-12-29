// Задание№1

// let phones = [
//
//     '590.423.4568',
//
//     '650.124.7234',
//
//     '650.507.9879',
//
//     '011.44.1343.529268',
//
//     '011.44.1344.478968',
//
//     '011.44.1644.429267',
//
//     '11.44.1343.52',
//
//     '11.44.1643.52' ]
//
// let resultPhones = phones.map(phone =>{
//
//     let lastDot = phone.lastIndexOf('.')
//
//     return phone.slice(0, lastDot + 2) + '****';
//
// })
//
// console.log(resultPhones)

// Задание№2

// let cards = [
//
//     '4000 0012 0056 9499',
//
//     '4000 0013 5456 7379',
//
//     '4000 0014 1456 9869',
//
//     '4000 0015 3466 7859',
//
//     '4000 0016 3556 6899',
//
//     '4000 0017 4456 4699']
//
// let result = cards.map(card =>{
//
//     let first1 = card.slice(0, 4)
//
//     let last2 = card.slice( -4)
//
//     return first1 + '****' + last2
//
// })
//
// console.log(result)

// Задание№3
//
// let prices = [
//
//     'Цена товара - 1200$',
//
//     'Стоимость - 500$',
//
//     'Цена не определена', '9999',
//
//     'Ценовая категория - больше 300$',
//
//     'Цена за услугу 500 EUR',
//
//     '150$',
//
// ]
//
// function getInfo(prices){
//
//     let Cena = prices.filter(item => item.startsWith('Цена')).length;
//
//     let Dollar = prices.filter(item => item.endsWith('$')).length;
//
//     return [Cena, Dollar];
//
// }
//
// console.log(getInfo(prices))

// Задание№4

// function kingSayd(string){
//
//     if (string.startsWith('Король сказал: ')){
//
//         console.log(string);
//
//     }else{
//
//         console.log('Король сказал: ' + string);
//
//     }
//
// }
//
// kingSayd("сегодня хорошая погода")
// kingSayd("Король сказал: hi")

// Задание №5
function isItFridayToday() {
    const today = new Date();
    const dayOfWeek = today.getDay();

    if (dayOfWeek === 5) {
        console.log('Сегодня пятница');
    } else if (dayOfWeek === 6) {
        console.log('Пятница была вчера');
    } else if (dayOfWeek === 4) {
        console.log('Пятница завтра');
    } else {
        let daysUntilFriday;

        if (dayOfWeek < 5) {
            daysUntilFriday = 5 - dayOfWeek;
        } else {
            daysUntilFriday = 5 + (7 - dayOfWeek);
        }

        let dayWord;

        if (daysUntilFriday === 1) {
            dayWord = 'день';
        } else if (daysUntilFriday >= 2 && daysUntilFriday <= 4) {
            dayWord = 'дня';
        } else {
            dayWord = 'дней';
        }

        console.log(`Пятница будет через ${daysUntilFriday} ${dayWord}`);
    }
}

isItFridayToday();
