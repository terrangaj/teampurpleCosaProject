# Story 4 Sequence Diagram: User changes profile picture

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

sequenceDiagram
title: User changes profile picture

   actor u as User
   participant app as App<br><view>
   participant pp as ProfilePage<br><view>
   participant us as UserService <br><<service>>
   participant db as DbForApi<br><<database>

   u->>app: navigates to a page
   
   app->>pp: navigate to
   activate pp
   
   pp->>us: editAvatar(oldGamertag,avatar) choose new profile picture
   activate us
   

    us->> db: modifyAvatar(oldGamertag,avatar)
    alt Profile picture could not update
        db-->>pes: boolean is false
    else
        db-->>pes: boolean is true
    end

    us-->>pp: boolean
    deactivate us

    pp-->>app: comfirmation message
    deactivate pp
    app-->>U: displays message 

```
