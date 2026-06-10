# UML Class Diagram for Release 2

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram

    class CrapsPage{
        +renderCrapsPage(element: HTMLElement, params: Object) HTMLElement
        +renderLeaderboardList(element:HTMLElement,params:params[]):HTMLElement
        +getGlobalThree(element: database, params:params[sortOrder, paging])
        +uploadCrapsScore(winStreak)
        +scoreCheck()
        +resetGame()
        +evaluateStreak()
        +modalWin()
        +modalLose()
        +renderLeaderboardList(element: HTMLElement, params: Object) HTMLElement
    }

    class NavBar {
        +renderNavBar(element: HTMLElement, params: Object) HTMLElement
    }

    class DiceRoller{
        +renderDiceRoller(element: HTMLElement, params: Object, diceArray: int[], score: int, lockable: bool, doneRoll()) HTMLElement
    }

    class UserService {
        <<service>>
        +login(email:string, password:string)
        +register(user:User[])
        +logoutUser() void
        +getUser(): JSON data
        +getGlobal(game, params): JSON data
        +getPersonal(game): Array[]
        +modifyGamertag(oldGamertag:string,newGamertag:string):boolean
        +modifyAvatar(gamertag:string, avatar:string):boolean
        +validateGamertag(newGamertag:string):boolean
    }

    class UserList {
        +registerUser(User[]:user)
        +checkUser(email:string, password:string)
        
    }

    class User {
        <<model>>
        id: string
        email: string
        password: string
        gamerTag: string
        profilePicture: String
        isAdmin: int
    }

    class LoginPage {
        +renderLoginPage(element:HTMLElement, title:String, pageNum:int)
        :HTMLElement
    }

    class RegisterPage {
         +renderRegisterPage(element:HTMLElement,title:string):HTMLElement
         +validate(password:String, confirmPassword:string) boolean
    }

    class LeaderboardPage{
        +renderLeaderboard(element:HTMLElement,params:params[]):HTMLElement

    }

    class LeaderboardList{
        +renderLeaderboardList(element:HTMLElement,params:params[]):HTMLElement
    }

    class YahtzeeCountPage {
        +renderYahtzeeCountPage(element:HTMLElement, title:String):HTMLElement
    }

    class YahtzeeScoreChart {
        +categories: String[]
        +categoriesFilled: int
        +renderYahtzeeScoreChart(element:HTMLElement, score:int, addScore:Function, submitScore:Function):HTMLElement
        -updateScore(score: int):int
        -gameOver(): boolean
        -createCategory(category: String): HTMLElement
        -buildScoreObject(score: int): Object
    }

    class ScoresService {
        +uploadYahtzeeCountScore(yahtzeeCountScoreObject: Object) : String
        +uploadCrapsScore(crapsScoreObject: Object) : String
    }

    class ProfilePage {
        <<view>>
        +renderProfilePage(element:HTMLElement,title:string):HTMLElement
    }

    class NavBar {
        <<component>>
        +renderNavBar(element:HTMLElement, paramsObject):HTMLElement
    }

    class PersonalLeaderboard {
        <<component>>
        +renderPersonalLbList(element, params):HTMLElement
    }


    class PigPage {
        <<view>>
        +renderPigPage(element:HTMLElement, params:Object) HTMLElement
        +updateLeaderboard()
        +updateScreen()
        +bankScore()
        +gameEnd()
        +scoreCheck()
        +resetGame()
        +modalEnd()
    }

    class BigPigPage {
        <<view>>
        +renderBigPigPage(element:HTMLElement, params:Object) HTMLElement
        +updateLeaderboard()
        +updateScreen()
        +bankScore()
        +gameEnd()
        +scoreCheck()
        +resetGame()
        +modalEnd()
    }
    
    class Footer{
        <<component>>
        +messageInterval: int
        +renderFooter(element:HTMLElement,params:Object):HTMLElement
        +getMessage()
        +showMessage()
        +nextMessage(direction:int)
        +assignEvent()
        +pauseInterval()
    }

    class MessagesService{
        <<service>>
        +getFooterMessages():messages[]
    }

    class profileEdit{
        <<component>>
        +changeProfilePicture(gamertag:String,imagePath:String)
        +changeGamertag(oldGamertag:String,newGamertag:String)
        +validateGamerTag(newGamertag:String): boolean
    }

    class ProfileEditService{
        <<service>>
        +modifyProfilePicture(gamertag:String,imagePath:String): boolean
        +modifyGamertag(oldGamertag:String,newGamertag:String): boolean
    }

    class SkillTestingQuestion {
        <<component>>
        +renderSkillTestingQuestion(element:HTMLElement):HTMLElement
        +showSkillTestingQuestion(element:HTMLElement, correctAnswer:function, incorrectAnswer:function, inputQuestion:Object):String
        -validateAnswer(correctAnswer:int):boolean

    }

    class FactDisplay{
        <<component>>
        +renderFact(element:HTMLElement, inputFacts:Object):HTMLElement
        +updateFact(element:HTMLElement):HTMLElement
    }

    class FactService{
        <<service>>
        +getFacts():Object
        +getQuestion(id:int):Object
        +getRandomQuestion(facts:Object):Object
    }

%% Relationships
LeaderboardPage --> LeaderboardList : implements 
LeaderboardPage --> ScoresService: uses
LoginPage --> UserService : uses
RegisterPage --> UserService : uses
YahtzeeCountPage --> YahtzeeScoreChart : uses
YahtzeeCountPage --> ScoresService : uses
NavBar <-- ProfilePage: layout
PersonalLeaderboard <-- ProfilePage: layout
ProfilePage --> UserService: fetches data
UserService --> User: uses
PigPage --> ScoresService : uses
BigPigPage --> ScoresService : uses
Footer-->MessageService: calls
ProfilePage-->UserService: Calls
YahtzeeCountPage --> FactService: fetches data
CrapsPage --> FactService: fetches data
YahtzeeCountPage --> SkillTestingQuestion: uses
YahtzeeCountPage --> FactDisplay: uses
CrapsPage --> SkillTestingQuestion: uses
CrapsPage --> FactDisplay: uses
%%----------------------- MERMAID MARKUP ABOVE --------------------%%
```
