# UML Class Diagram for story1_user_views_profile_page

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

classDiagram 

    class ProfilePage {
        <<view>>
        +renderProfilePage(element:HTMLElement,title:string):HTMLElement
    }

    class NavBar {
        <<component>>
        +renderNavBar(element:HTMLElement, paramsObject):HTMLElement
    }


    class User {
        <<model>>
        id: string
        email: string
        password: string
        gamerTag: string
        profilePictureId: int
        isAdmin: int (0-false, 1-true)
    
    }

    class UserService {
        <<service>>
        +getUser(id: string): User
    }

    class UserCard {
        <<component>>
        +renderUserCard(element:HTMLElement, paramsObject:Object):HTMLElement
    }

    %% Relationships
    NavBar <-- ProfilePage: layout
    UserCard <-- ProfilePage: layout

    ProfilePage --> UserService: fetches data
    ProfilePage --> User: uses
