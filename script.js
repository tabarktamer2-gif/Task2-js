
let totalInput = Number(prompt("أدخل إجمالي الفاتورة :"));
let peopleInput = Number(prompt("أدخل عدد الأشخاص :"));
let serviceInput = Number(prompt("أدخل نسبة الخدمة % :"));
let discountInput = Number(prompt("أدخل نسبة الخصم % :"));

let discountAmount = (totalInput * discountInput) / 100;
let afterDiscount = totalInput - discountAmount;

let serviceAmount = (afterDiscount * serviceInput) / 100;
let grandTotal = afterDiscount + serviceAmount;
let perPerson = grandTotal / peopleInput;

document.write(`
<div class="container">

    <h1>الإجمالي النهائي: ${grandTotal} جنيه</h1>

    <hr>

    <p>عدد الأشخاص: ${peopleInput} شخص</p>

    <p>نسبة الخصم: ${discountInput}%</p>

    <p>المبلغ الذي تم خصمه: ${discountAmount} جنيه</p>

    <p>الإجمالي بعد الخصم: ${afterDiscount} جنيه</p>

    <p>نسبة الخدمة: ${serviceInput}%</p>

    <p>مبلغ الخدمة: ${serviceAmount} جنيه</p>

    <p>نصيب الفرد الواحد: ${perPerson} جنيه</p>

</div>
`);

