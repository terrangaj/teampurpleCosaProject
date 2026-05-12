# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

%% ------------------ MODELS -----------------

class user{
    id: string
}

class dice-roller{
    +roll()
    +updateScore(roll:dice[], score:int)
}

class craps-service{
    +submit(id:string,score:int):int
}

class craps-page{
    +renderCrapsPage(element:HTMLElement, userId:string, title:string)
}

class previous-roll{
    rolls: dice[]
    +storeRoll(roll:dice[])
}

    ```