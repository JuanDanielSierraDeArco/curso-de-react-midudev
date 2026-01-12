import { TwitterFollowCard } from "./TwitterFollowCard";
import "./App.css";

function App() {
    // const formatuserName = (userName) => `@${userName}`
    // const formattedUserName = <span>@userName</span>

    return (
        <div className="App">
            <TwitterFollowCard 
            userName="JuanDanielSDA" 
            name="Juan Daniel Sierra"
            userNameimg="JuanDanielSierraDeArco"
            isFollowing/>
        
            <TwitterFollowCard 
            userName="JuanDanielSDA" 
            name="Juan Daniel Sierra De Arco"
            userNameimg="JuanDanielSierraDeArco"
            isFollowing/>
        </div>
    )
}

export {App}