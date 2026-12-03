## AI Usage Log

## Week 1
* None

## Week 2

* Tool(s): ChatGPT
* What I asked for: Help understanding React components, JSX syntax, and how to organise the project files.
* What I kept, changed or rejected, and why: I used the explanations and examples that matched the lab requirements and adjusted the code to fit my project.
* One thing the AI got wrong and how I fixed it: Some suggested code needed adjustments to match my existing file structure. I checked the filenames and imports and corrected them.

## Week 3

* Tool(s): ChatGPT
* What I asked for: Help with fetching vendors, cart, checkout and order notes.
* What I kept, changed or rejected, and why: I used the suggested code and changed the vendor data to include my cafe and two friends cafes.
* One thing the AI got wrong and how I fixed it: The matric numbers were placeholders, so I replaced mine with my actual matric number.

## Week 4
* Tool(s): ChatGPT
* What I asked for: Help fixing problems with React Router, page navigation and components that were not displaying correctly.
* What I kept, changed or rejected, and why: I used the explanations and suggestions to understand the errors and make changes to my existing code.
* One thing the AI got wrong and how I fixed it: Some suggested imports did not work with my project setup, so I checked the package and corrected the imports.

## Week 5

* Tool(s): ChatGPT
* What I asked for: Help setting up Firebase login and registration and making sure each user has their own cart and orders.
* What I kept, changed or rejected, and why: I followed the suggested steps and adjusted some parts to fit my existing CampusEats project.
* One thing the AI got wrong and how I fixed it: The cart and orders were shared between users at first. I changed the localStorage keys to separate the data for each user.

## Week 6

* Tool(s): ChatGPT
* What I asked for: Help understanding how to locate order documents in Firebase Firestore and how to update an order status.
* What I kept, changed or rejected, and why: I followed the instructions to navigate the Firestore Console and update the status field. This helped me understand how to manage and check data directly in Firestore.
* One thing the AI got wrong and how I fixed it: The initial instructions were a little unclear about which collection to open. I checked the Firestore database structure and located the correct orders collection.

## Week 7

* Tool(s): ChatGPT
* What I asked for: Help understanding Firestore Security Rules, managing different user roles and connecting vendor orders with the correct shop owner.
* What I kept, changed or rejected, and why: I used some code suggestions for the more complicated Firebase functions. I adjusted the code to fit my existing project structure and tested the vendor approval, dashboard and order management features myself.
* One thing the AI got wrong and how I fixed it: Some suggested file paths did not match my project structure. I checked the existing folders and corrected the file locations and imports.

## Week 8

* Tool(s): ChatGPT, VS Code, React Developer Tools, Vitest, Firebase CLI.
* What I asked for: I used ChatGPT to help me improve the performance of CampusEats using memo, useCallback, useMemo and lazy loading. I also asked for help setting up Vitest, writing tests, testing my personal feature and deploying the application using Firebase Hosting.
* What I kept, changed or rejected, and why: I kept the suggestions for improving component performance, splitting pages into separate chunks and creating automated tests. I also used the guidance to configure Firebase Hosting and test the live application. I checked the code and made changes based on my project requirements.
* One thing the AI got wrong and how I fixed it: During deployment testing, ChatGPT first suggested that my Firestore rules might be causing a permission error. After checking Firestore, I found that I was using the wrong vendor document ID in the URL. I opened the correct vendor URL using its actual document ID, and the menu loaded successfully.