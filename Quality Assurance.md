### **Day1**:

Bugs

hotfix

Errors

Defects

Failures



###### **Test Types:**

###### \-White Box testing :

Tests based on system's internal structure (Code, Architecture, Dataflows)

* Unit Testing
* Testing for memory leaks
* Penetration
* Path



###### \-Black box testing :

A tester does not have any info about the internal working of the software system

* Functional
* Non- Functional
* Regression



###### \-Functional Testing :

Tests that evaluates functions that the system should perform.

* Unit
* Smoke
* Regression
* API
* Component
* Sanity
* Integration
* UI



### **-Day 3**

Performed Test case in Excel.



### **-Day 4**

###### 1.Requirements Traceability Matrix (RTM)



###### 2.Test Management:

Consists of organizing, controlling, ensuring traceability and visibility of the testing process in order to deliver



###### \-Test organization:

Procedure of defining roles in  the testing process.



###### \-Test Estimation(Planning):

A management activity which approximates how long a task would take to complete. Basically determination of how long and how much the testing cost.

* Estimation of what ? : Resources, Times, Human skill, Cost
* How to estimate?

1.Divide the whole project task into subtasks

2.Allocate each task to team member

3.Effort Estimation For Tasks

4.Validate the estimation



###### \-Test Monitoring and Control:

&#x20;A process in which the testing activities and testing efforts are evaluated in order to track current progress of testing activity, finding and tracking test metrics, estimating the future actions based on the test metrics and providing feedback to the concerned team as well as stakeholders about current testing process.

&#x09; Test control in the test execution is a process of taking actions based on the results of the test monitoring process.

* How to monitor and control test?

1.Create Monitoring plan

2.Update Progress record

3.Analyze record and make adjustments

4.Procedure the report

Project working process: (Scrum: Works In cycle basis, Kanvan: No cycle of sprints)



###### \-Risk Analysis:

Risk is the probability of occurrence of an undesirable event. Risk should be identified and corresponding solutions should be determined before the start of the project.

* How to perform risk analysis?
1. Identify the risks
2. Analyse impact of each Identified Risk
3. Take Countermeasures for the identified \& Analysed Risks





### **-Day 5**

* ###### **Defect Management Process**
1. Discovery of defect
2. Defect Categorization
3. Fixing of Defect by developers
4. Verification by testers
5. Defect closure
6. Defect Reports



* ###### **Playwright Automated Testing tool**

&#x09;-Open source platform developed by Microsoft

&#x09;Playwright is a node.js library that automates Chromium, Firefox and Webkit.

###### Pros-

1. Supports multi-tab, multi-user, and iframe 
2. supports different types of testing, such as end to end , functional and API testing
3. Generate an HTML report to view the results of the test run in the browser.
4. Auto waiting of elements
5. GUI interface
6. Attachments for test runs



###### Cons- 

1. Does not support Microsoft EDGE or earlier IE11
2. Uses a desktop browser instead of a real device to emulate a mobile device 
3. APIRequest method does not support disabling tracking redirects
4. Confusing Documentation
5. Smaller community



* ###### **Annotations:**

test beforeAll

test BeforeEach

test describe

test 

test skip

test fail

test only

test slow

test afterEach

Test AfterAll



* Assertions: 

includes test assertions in the form of expect function

To make an assertion, call expect(value) and choose a matcher that reflects the expectation

Syntax: 

&#x09;await expect(page.getByTestId("status")).toHaveText("Submitted");



Auto-retrying assertion

non-retrying assertion

Negating matchers

Soft assertions

Custom expect message

expect.configure

expect.poll

expect.toPass







  await page.fill('input[name="email"]', 'Raunak@gmail.com');
  await page.fill('input[name="password"]', 'pedo18file');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('http://localhost:3000/dashboard');























































