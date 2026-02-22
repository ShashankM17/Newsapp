import Newsitems from './NewsItems';
import React, { Component } from 'react'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';

export default class extends Component {

  static defaultProps = {
    contry: 'us',
    category: 'general',
  }
  static PropsTypes = {
    contry: PropTypes.string,
    category: PropTypes.string,
  }

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1
    }
    document.title = this.props.category

  }


  async UpdateNews() {
    this.setState({ loading: true })
    const link = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=3f610b776e0a42449b6adc1c3c257026&pageSize=8&page=${this.state.page}`;
    let data = await fetch(link);
    let pursedata = await data.json();
    console.log(pursedata);
    this.setState({
      articles: pursedata.articles,
      loading: false,
      totalResults: pursedata.totalResults
    })

  }




  async componentDidMount() {
    this.UpdateNews();
    // this.setState({loading:true})
    // let link = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=apiKey=3f610b776e0a42449b6adc1c3c257026&page=1&pageSize=8`;
    // let data = await fetch(link);
    // let pursedata = await data.json();
    // console.log(pursedata);
    // this.setState({
    //   articles: pursedata.articles,
    //   loading:false,
    //   totalResults: pursedata.totalResults
    // })

  }
  //apiKey=3f610b776e0a42449b6adc1c3c257026

  next = async () => {
    this.UpdateNews();
    //   this.setState({loading:true})
    //  let link = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category${this.props.category}&apiKey=3f610b776e0a42449b6adc1c3c257026&page=${this.state.page + 1}&pageSize=8`;
    //   let data = await fetch(link);
    //   let pursedata = await data.json();
    //   console.log(pursedata);
    this.setState({
      // articles: pursedata.articles,
      page: this.state.page + 1,
      loading:false,

    })

  }

  fetching = async ()=>{
 
  const link = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=3f610b776e0a42449b6adc1c3c257026&pageSize=8&page=${this.state.page}`;
  let data = await fetch(link);
  let pursedata = await data.json();
    console.log(pursedata);
    this.setState({
      articles: pursedata.articles.concat(this.state.articles),
      loading: false,
      totalResults: pursedata.totalResults
    })
    // this.setState({
    //  page:this.state.page + 1
    // })
   

  }

  prev = async () => {
    this.UpdateNews();
    // this.setState({loading:true})
    //  let link = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=apiKey=3f610b776e0a42449b6adc1c3c257026&page=${this.state.page -1}&pageSize=8`;
    //   let data = await fetch(link);
    //   let pursedata = await data.json();
    //   console.log("next");
    this.setState({
      // loading:false,
      // articles: pursedata.articles,
      page: this.state.page - 1
    })

  }




  render() {

    return (
      <>
        <div style={{marginTop:"90px"}}> 
          <h1 className='text-center my-3 '> News App-Top Headlines </h1>

        </div>
        
        {/* <div className='text-center'>{this.state.loading ? <Spinner /> : " "}</div> */}
        <InfiniteScroll
          dataLength={this.state.articles.length} //This is important field to render the next data
          next={this.fetching}
          hasMore={this.state.articles.length != this.state.totalResults}
          loader={<Spinner/>}
         

        

        >
          <div className='container'>
         <div className='row my-3 mx-1'>


                
          {this.state.articles && this.state.articles.map((element) => {
            return <div className='my-2  col-md-4' key={element.urlToImage}>
              <Newsitems url={element.url} title={element.title.slice(0, 25)} description={element.description ? element.description.slice(0, 65) : " "} urlToImage={element.urlToImage}
                author={element.author} publishedAt={element.publishedAt} source={element.source.name} />
            </div>
          })}
          </div>
        </div>
        </InfiniteScroll>
        
        {/* <div className='d-flex justify-content-between'>
          <button type="button" disabled={this.state.page <= 1} onClick={this.prev} className="btn btn-warning"> &larr;Previous</button>
          <button type="button" disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / 8)} onClick={this.next} className="btn btn-warning">Next &rarr;</button>
        </div> */}
        
      
      </>
       

    )
  }
}


