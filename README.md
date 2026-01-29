# Assessment

Setup
install node 20.20.0

run below commands to initial android and ios folder
- npm install
- npx expo prebuild --clean

run this command to start:
- yarn android

Explaination about the feature

There are 3 screens: Sign In, Sign Up and Home Screen.
1> Sign In: 
Include input fields for:
▪ Email
▪ Password
o A "Sign In" button that triggers the login function from the AuthContext.

Requirements:
- Email and password r mandatory
- Email must be the right email format
- Password can not be emprty. You can click Eyes button on the right of password input to see the password value.
- Click Sign Up button to navigate to Sign Up screen

2> Sign Up: 
Include input fields for:
▪ Name
▪ Email
▪ Password
o A "Sign up" button that triggers the signup function from the AuthContext.

Requirements:
- Name, Email and password r mandatory
- Email must be the right email format
- Password can not be emprty and must follow some conditions: At least 6 characters, At least one uppercase letter, At least one lowercase letter, At least one number, At least one special character . You can click Eyes button on the right of password input to see the password value.

3> Home screen
I design like profile screen and the header is animated. u can sroll up and the small header will be showed.
- Click Sign out button to clear user logged in and it will navigate back to Sign In screen.


Note:
there is a button at the top right in each screen that u can toggle theme light or dark.
