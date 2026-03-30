// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {data} = props
  const {name, avatarUrl, issuesCount, forksCount, id, starsCount} = data

  return (
    <li className="li2">
      <img src={avatarUrl} alt={name} className="logo1" />
      <h1 className="h3">{name}</h1>
      <div className="div3">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          className="logo2"
          alt="stars"
        />
        <p className="h4">{starsCount}</p>
      </div>
      <div className="div3">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          className="logo2"
          alt="forks"
        />
        <p className="h4">{forksCount}</p>
      </div>
      <div className="div3">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          className="logo2"
          alt="open issues"
        />
        <p className="h4">{issuesCount}</p>
      </div>
    </li>
  )
}
export default RepositoryItem
