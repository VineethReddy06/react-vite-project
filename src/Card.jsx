import profilepic from './assets/vineethphoto.jpg'
function Card(){
    return(
        <div className="card">
            <img className="card-image" src={profilepic} alt="profile picture"></img>
            <h2 className="card-title">Vineeth</h2>
            <p className="card-text">I love to design websites</p>

        </div>
    )
}

export default Card