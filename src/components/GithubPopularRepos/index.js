import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

class GithubPopularRepos extends Component {
  state = {tabs: languageFiltersData[0].id, newlist: [], api: ''}

  sConstants = {
    success: 'SUCCESS',
    fail: 'FAIL',
    load: 'LOAD',
  }

  func = id => {
    this.setState({tabs: id}, this.dataget)
  }

  componentDidMount = () => {
    this.dataget()
  }

  dataget = async () => {
    const {tabs} = this.state
    this.setState({api: this.sConstants.load})

    const response = await fetch(
      `https://apis.ccbp.in/popular-repos?language=${tabs}`,
    )
    if (response.ok) {
      const data = await response.json()
      const object1 = data.popular_repos.map(each => ({
        name: each.name,
        id: each.id,
        issuesCount: each.issues_count,
        forksCount: each.forks_count,
        starsCount: each.stars_count,
        language: each.language ? each.language.toUpperCase() : '',
        avatarUrl: each.avatar_url,
      }))
      this.setState({newlist: object1, api: this.sConstants.success})
    } else {
      this.setState({api: this.sConstants.fail})
    }
  }

  success = () => {
    const {newlist} = this.state

    return (
      <ul className="ul2">
        {newlist.map(each => (
          <RepositoryItem data={each} key={each.id} />
        ))}
      </ul>
    )
  }

  load = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  fail = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="logo4"
      />
      <p className="h5">Something Went Wrong</p>
    </div>
  )

  switch1 = () => {
    const {api} = this.state
    const {sConstants} = this
    switch (api) {
      case sConstants.success:
        return this.success()
      case sConstants.fail:
        return this.fail()
      case sConstants.load:
        return this.load()
      default:
        return null
    }
  }

  render() {
    const {tabs} = this.state
    return (
      <div className="div1">
        <h1 className="h1">Popular</h1>
        <ul className="ul">
          {languageFiltersData.map(each => (
            <LanguageFilterItem
              data={each}
              key={each.id}
              k={each.id === tabs}
              func={this.func}
            />
          ))}
        </ul>
        {this.switch1()}
      </div>
    )
  }
}
export default GithubPopularRepos
