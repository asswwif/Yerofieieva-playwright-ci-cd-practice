import { test, expect } from '@playwright/test'

/*test('Отримання списку постів через GET', async ({ request }) => {

 // Виконуємо GET запит до endpoint
 const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')

 // Перевірка статусу успішності відповіді
 expect(response).toBeOK()

 // Отримання тіла відповіді у форматі JSON
 const body = await response.json()

 // Валідація даних: перевіряємо, що повернувся об'єкт із правильним ID
 expect(body).toMatchObject({
   id: 1,
   userId: 1
 })
  // Перевіряємо наприклад, що поле 'title' не порожнє і є типом string expect(typeof body.title).toBe('string')

 //Можна перевірити отримувані дані розкоментувававши рядок нижче
 console.log(body)
})

test('Створення нового поста через POST', async ({ request }) => {
 const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
   data: {
     title: 'Мій тестовий пост',
     body: 'Це зміст мого запиту',
     userId: 1
   },
   headers: {
     'Content-type': 'application/json; charset=UTF-8',
   }
 });

 // Перевірка статус-коду: 201 Created (успішне створення)
 expect(response.status()).toBe(201)


 // Отримання тіла відповіді у форматі JSON
 const body = await response.json()

 // Перевірка, що сервер повернув надіслані дані + згенерований ID
 expect(body.title).toBe('Мій тестовий пост')
 expect(body).toHaveProperty('id')

 //Можна перевірити збережені на сервері дані розкоментувававши рядок нижче
 console.log(body)

})*/

// Етап 4
// Завдання 1
test('Валідація отримання списку ресурсів (GET)', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts');
  expect(response).toBeOK();
  const body = await response.json();
  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBeGreaterThan(0);
});
// Завдання 2
test('Створення ресурсу з повною перевіркою (POST)', async ({ request }) => {
  const myData = { title: 'Lesson', body: 'Learning Playwright', userId: 10 };
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: myData
  });
  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body).toMatchObject(myData);
  expect(body).toHaveProperty('id');
});
// Завдання 3
test('Негативний тест: обробка помилки "Ресурс не знайдено" (GET-запит)', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/9999');
  expect(response.status()).toBe(404);
  expect(response.ok()).toBeFalsy();
});

// Завдання 4
test('Видалення ресурсу та перевірка ідемпотентності (DELETE-запит)', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Object.keys(body).length).toBe(0); 
});

