## Reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperative UI means manually telling the browser how to change the page. Declarative UI means describing what the page should look like, and React updates it when the data changes.

2. Why must a component name start with a capital letter?

A component name starts with a capital letter so React can recognise it as a custom component instead of a normal HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?

A fragment allows us to group multiple elements without adding an extra HTML element to the page. This keeps the HTML structure cleaner.

4. Name one benefit of splitting the UI into small components.

Small components make the code easier to read, maintain, and reuse in different parts of the application.

## Week 6

1. Order Placement Process

When the user clicks Place Order, the system first checks whether the checkout information is valid. Then, it calls the handlePlacegot
Order() function in CartPage.jsx. This function sends the cart details to placeOrders() in orders.js to save the orders in Firestore. After the order is saved successfully, the user will be redirected to the My Orders page. The orders are displayed using useMyOrders() and subscribeToMyOrders(), which listen for changes in Firestore. This is why I do not need to manually update the orders using setOrders().

2. Firestore Database Structure

The orders collection is stored separately from the vendors collection in Firestore. This makes it easier to manage and find student orders. Each order also stores the vendor name, item name and price instead of only storing their IDs. This is because I want the order details to remain the same even if the vendor changes the menu later. For example, if the price of Shawarma changes from RM6.50 to RM7.00, the previous order will still show the original price. It also makes it easier to display the order details on the My Orders page.

3. Personal Feature: Order Notes per Item

My personal feature for this lab is Order Notes per Item. This feature allows students to add special notes to their food items, such as less spicy or no onions. The notes are saved inside the items array in each document under the orders collection. The field used to store the notes is called note. In my orders.js file, I used this line to save the notes:

note: note || ''

In OrdersPage.jsx, I used the following code to display the notes:

{item.note && \ — Note: ${item.note}`}`

This allows students to see their special instructions when viewing their orders.

4.3 Bugs Encountered and Fixes

During this lab, I encountered an error when running my application because of an issue with the OrderStatus component import. I checked the error using the terminal and found that the component was missing its default export. I fixed it by adding export default OrderStatus to the file. I also encountered an error when placing an order because some old cart items did not have a vendorId. I fixed this by removing the old items and adding them again from the updated vendor menus.

## Week 7


1. Copy one rule from your firestore.rules (the order or menu rule) and explain it line by line: who is allowed, and which condition stops everyone else?

The menu rule allows everyone to read menu items. Only the admin and the shop owner can write menu data. The isAdmin() function checks if the user has an admin role. The signedIn() function checks if the user is logged in. The vendorOwner(vendorId) function checks the owner of the shop. A student cannot change menu details because the student is not the admin or shop owner.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

For users, a user can read their own profile. The admin can read all user profiles. Only the admin can change user roles. For vendors, everyone can read approved shops. The admin and shop owner have permission to manage vendor data. For menu items, everyone can view the menu. Only the admin and shop owner can add, update or delete menu items. For orders, students can read their own orders, vendors can read orders from their shops, and admins can read all orders. Students can create their own orders and update the pickup time or cancel an order while its status is Received. Vendors can update the order status.

3.Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding vendor buttons in React only changes what users can see on the screen. A student can still try to change the menu price using another method. The student can send a request directly to Firestore. React does not protect the database. Firestore Security Rules check the user’s identity and permission. The rules deny the request if the user is not an admin or shop owner.

## Week 8

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

I created four test files with a total of 11 tests using Vitest and React Testing Library. The validation tests check whether the checkout form accepts valid information and detects missing or incorrect information. These tests can catch problems such as users submitting an order without filling in the required fields. The MenuItemCard tests check whether the item name and price appear, the Add to Cart button works, and sold-out items cannot be added. The ProtectedRoute tests check whether users who are not logged in are redirected to the login page. I also tested my personal feature, Order Notes per Item, to make sure notes are trimmed correctly and long notes are still supported. All 11 tests passed successfully.

2. Your deployment: the steps you ran, your live URL, and one problem you hit with its fix.

I deployed my CampusEats application using Firebase Hosting. First, I configured Firebase Hosting to use the dist folder and enabled the single-page application rewrite in firebase.json. I also connected the project to my Firebase project, campuseats-2413997, and added a deploy script in package.json. After that, I ran npm run deploy to build and deploy the application. One problem I faced was a permission error when opening a vendor menu because I used an incorrect vendor document ID in the URL. I checked the vendor document in Firestore and opened the correct URL using its actual document ID. My live website is https://campuseats-2413997.web.app.

3. One decision from Weeks 5–8 you would make differently now, and why.

If I could make one decision differently, I would plan and organise my code structure earlier. During development, I sometimes had to return to existing files to move functions, fix imports and improve the code. I would separate important functions into service files and keep reusable logic in different files from the beginning. This would make the project easier to understand and maintain. It would also make testing easier because I could test individual functions without depending on the whole application.