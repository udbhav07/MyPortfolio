import profile from '../data/profile.json'

export default function Home(){
    return(
        <main>
            <h1>{profile.name}</h1>
            <p>{profile.about}</p>
        </main>
    )
}