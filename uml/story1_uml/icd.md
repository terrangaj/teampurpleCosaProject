# UML Class Diagram for story1_user_views_profile_page

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

classDiagram 

    class ProfilePage {
        +renderProfilePage(element:HTMLElement,title:string):HTMLElement
    }

    class NavBar {

    }

    class ScoreBoard {

    }

    class User {

    }