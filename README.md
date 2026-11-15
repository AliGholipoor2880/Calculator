# Calculator

## Introduction

A responsive and interactive calculator developed using HTML, CSS, Bootstrap, and JavaScript. This project provides essential mathematical operations through a custom keypad and a simple user interface.

## Description

This calculator allows users to perform mathematical calculations using both a custom on-screen keypad and interactive input fields. It supports basic arithmetic operations and percentage calculations.

The project is structured with separate JavaScript functions to manage calculations, validate user inputs, handle errors, and control the calculator's behavior.

## Features

- **Basic Arithmetic Operations:** Addition (+), Subtraction (-), Multiplication (×), and Division (/).
- **Percentage Calculation:** Supports percentage calculations using the percentage operator (%).
- **DEL Button:** Removes the last entered character from the input fields.
- **AC Button:** Clears all inputs and resets the calculator.
- **Input Validation:** Checks empty fields and validates numeric inputs.
- **Error Handling:** Prevents division by zero and displays appropriate error messages.
- **Interactive Keypad:** Provides dedicated buttons for numbers and mathematical operators.
- **Input Management:** Controls the availability of input fields based on the user's actions.
- **Responsive Design:** Adapts the calculator layout to different screen sizes.

## How It Works

1. **Enter the First Number:** The user enters the first number using the calculator keypad.
2. **Select an Operator:** The user selects one of the available mathematical operators.
3. **Enter the Second Number:** After selecting an operator, the second input becomes available.
4. **Perform Calculation:** By clicking the equals button, the `main()` function validates the inputs and starts the calculation process.
5. **Operation Selection:** The `qale()` function identifies the selected operator and calls the corresponding mathematical function.
6. **Display Result:** The final calculation result is displayed on the calculator screen.

## JavaScript Structure

The project uses separate functions to organize the calculation logic and improve code readability and maintainability.

| Function         | Description                                      |
| ---------------- | ------------------------------------------------ |
| `main()`         | Controls the main calculation process            |
| `qale()`         | Identifies and dispatches the selected operation |
| `add()`          | Performs addition                                |
| `subtract()`     | Performs subtraction                             |
| `multiply()`     | Performs multiplication                          |
| `divide()`       | Performs division and handles division by zero   |
| `percent()`      | Calculates percentages                           |
| `manageInputs()` | Controls input availability                      |
| `del()`          | Removes the last character                       |
| `AC()`           | Clears all inputs and resets the calculator      |

## Tools & Technologies

- **HTML5:** Structuring the calculator interface.
- **CSS3:** Styling and visual design.
- **Bootstrap:** Responsive layout and grid system.
- **JavaScript (Vanilla JS):** Calculation logic, DOM manipulation, event handling, and input validation.

## Note

This project was developed as a practical exercise to improve JavaScript programming skills, especially DOM manipulation, functions, conditional statements, event listeners, input validation, and interactive user interface development.

## Live Demo

[Calculator - Live Demo](#https://aligholipoor2880.github.io/Calculator/)

## Developer

**Ali Gholipoor**

GitHub: [AliGholipoor2880](https://github.com/AliGholipoor2880)

---

# ماشین حساب

## معرفی

یک ماشین‌حساب تعاملی و واکنش‌گرا که با استفاده از HTML، CSS، Bootstrap و JavaScript توسعه داده شده است. این پروژه امکان انجام عملیات اصلی ریاضی را از طریق یک صفحه‌کلید اختصاصی و رابط کاربری ساده فراهم می‌کند.

## توضیحات

این ماشین‌حساب به کاربران امکان می‌دهد محاسبات ریاضی خود را از طریق صفحه‌کلید اختصاصی و فیلدهای ورودی تعاملی انجام دهند. این پروژه از عملیات اصلی ریاضی و محاسبه درصد پشتیبانی می‌کند.

ساختار پروژه با استفاده از توابع مجزای JavaScript طراحی شده است تا محاسبات، اعتبارسنجی ورودی‌ها، مدیریت خطاها و کنترل عملکرد ماشین‌حساب به شکل منظم انجام شوند.

## قابلیت‌ها

- **عملیات اصلی ریاضی:** انجام عملیات جمع (+)، تفریق (-)، ضرب (×) و تقسیم (/).
- **محاسبه درصد:** پشتیبانی از محاسبات درصدی با استفاده از عملگر درصد (%).
- **دکمه DEL:** حذف آخرین کاراکتر واردشده از فیلدهای ورودی.
- **دکمه AC:** پاک‌کردن تمام ورودی‌ها و بازگرداندن ماشین‌حساب به حالت اولیه.
- **اعتبارسنجی ورودی‌ها:** بررسی خالی نبودن فیلدها و معتبر بودن مقادیر عددی.
- **مدیریت خطا:** جلوگیری از تقسیم بر صفر و نمایش پیام‌های خطای مناسب.
- **صفحه‌کلید تعاملی:** ارائه دکمه‌های اختصاصی برای ورود اعداد و انتخاب عملگرهای ریاضی.
- **مدیریت ورودی‌ها:** کنترل فعال و غیرفعال بودن فیلدهای ورودی بر اساس عملکرد کاربر.
- **طراحی واکنش‌گرا:** سازگاری ظاهر ماشین‌حساب با اندازه‌های مختلف صفحه‌نمایش.

## نحوه عملکرد

۱. **ورود عدد اول:** کاربر عدد اول را از طریق صفحه‌کلید ماشین‌حساب وارد می‌کند.

۲. **انتخاب عملگر:** کاربر یکی از عملگرهای ریاضی موجود را انتخاب می‌کند.

۳. **ورود عدد دوم:** پس از انتخاب عملگر، فیلد ورود عدد دوم فعال می‌شود.

۴. **انجام محاسبه:** با فشردن دکمه مساوی، تابع `main()` ورودی‌ها را اعتبارسنجی کرده و فرآیند محاسبه را آغاز می‌کند.

۵. **انتخاب عملیات:** تابع `qale()` عملگر انتخاب‌شده را تشخیص داده و تابع محاسباتی مربوط به آن را فراخوانی می‌کند.

۶. **نمایش نتیجه:** نتیجه نهایی محاسبه در نمایشگر ماشین‌حساب نمایش داده می‌شود.

## ساختار جاوااسکریپت

در این پروژه از توابع مجزا برای سازمان‌دهی منطق محاسبات و افزایش خوانایی و نگهداری آسان‌تر کد استفاده شده است.

| نام تابع         | توضیحات                                      |   |   |
| ---------------- | -------------------------------------------- | - | - |
| `main()`         | مدیریت فرآیند اصلی محاسبات                   |   |   |
| `qale()`         | تشخیص و هدایت عملیات انتخاب‌شده              |   |   |
| `add()`          | انجام عملیات جمع                             |   |   |
| `subtract()`     | انجام عملیات تفریق                           |   |   |
| `multiply()`     | انجام عملیات ضرب                             |   |   |
| `divide()`       | انجام عملیات تقسیم و مدیریت تقسیم بر صفر     |   |   |
| `percent()`      | محاسبه درصد                                  |   |   |
| `manageInputs()` | مدیریت وضعیت فعال و غیرفعال بودن فیلدها      |   |   |
| `del()`          | حذف آخرین کاراکتر                            |   |   |
| `AC()`           | پاک‌کردن تمام ورودی‌ها و بازنشانی ماشین‌حساب |   |   |

## ابزارها و تکنولوژی‌ها

- **HTML5:** ایجاد ساختار و عناصر رابط کاربری ماشین‌حساب.
- **CSS3:** طراحی ظاهری، رنگ‌بندی و استایل‌دهی عناصر.
- **Bootstrap:** استفاده از سیستم گرید و طراحی واکنش‌گرا.
- **JavaScript (Vanilla JS):** پیاده‌سازی منطق محاسبات، مدیریت DOM، کنترل رویدادها و اعتبارسنجی ورودی‌ها.

## نکته

این پروژه به‌عنوان یک تمرین عملی برای تقویت مهارت‌های برنامه‌نویسی JavaScript توسعه داده شده است؛ به‌خصوص در زمینه کار با DOM، توابع، دستورات شرطی، مدیریت رویدادها، اعتبارسنجی ورودی‌ها و توسعه رابط‌های کاربری تعاملی.

## مشاهده آنلاین

[مشاهده ماشین حساب - Live Demo](#https://aligholipoor2880.github.io/Calculator/)

## توسعه‌دهنده

**علی قلی‌پور**

گیت‌هاب: [AliGholipoor2880](https://github.com/AliGholipoor2880)
