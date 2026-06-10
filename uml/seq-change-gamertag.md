# Story 4 Sequence Diagram: User changes profile gamertag

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%


sequenceDiagram
title: User changes profile gamertag

   actor u as User
   participant app as App<br><view>
   participant pp as ProfilePage<br><view>
   participant us as UserService <br><<service>>
   participant db as DbForApi<br><<database>

   u->>app: navigates to a page
   
   app->>pp: navigate to
   activate pp
   
   
   
   
   pp->>us: validateGamertag(newTag)
   activate us
   loop until valid
        alt Gamertag does not meet guidelines
                us-->>pp: Gamertag is not valid

        else
                us-->>pp: Gamertag is valid
        end
    end

    pp->>us:editGamertag()
    
    us ->> db: modifyGamertag(oldGamertag,newGamertag)
    alt gamertag could not update
        db-->>us: boolean is false
    else
        db-->>us: boolean is true
    end

    us-->>pp: boolean
    deactivate us

    pp-->>app: comfirmation message
    deactivate pp

    app-->>u: displays message 

```



```
