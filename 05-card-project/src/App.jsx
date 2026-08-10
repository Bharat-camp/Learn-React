import React from 'react'
import Card from './components/Card.jsx'
const App = () => {
  const jobs = [
  {
    company: "Amazon",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJW-Kq9gfty56z8kGjFSbD8c4qkG3HmSul4stGRc3jig&s=10",
    time: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$45/hr",
    location: "Bangalore"
  },
  {
    company: "Google",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_-aa4QAmLM93FQ0PPNQ0kNuxwSr3C84c8GTgI6LotBg&s=10",
    time: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Hyderabad"
  },
  {
    company: "Microsoft",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT24biC_n_zokNcI0UptspuVGTZ8NcKeC2l0qQXjSm8Rg&s=10",
    time: "1 week ago",
    post: "Backend Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Noida"
  },
  {
    company: "Meta",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY_JBFUbNhDDcC9fWiBwIoaq56CypvPCvEUYUwdzfK0w&s=10",
    time: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hr",
    location: "Mumbai"
  },
  {
    company: "Apple",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3rApSjDXCOAsStw4_AN64xcOJJNOKor2lTOhPxChGPA&s=10",
    time: "6 days ago",
    post: "Product Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hr",
    location: "Pune"
  },
  {
    company: "Netflix",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ91gke83AgsjipPMZmrsDP0-K7oWgm4ZCkxZNh9Exo3Q&s=10",
    time: "4 days ago",
    post: "UI Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$48/hr",
    location: "Chennai"
  },
  {
    company: "Adobe",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdw25jftXsY8viOcyk7Vp3VAJ7Z92PBLmgj44SYcbb8s_zp-EPMppcGgc&s=10",
    time: "1 day ago",
    post: "Graphic Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$30/hr",
    location: "Gurgaon"
  },
  {
    company: "Tesla",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq7DcYnHS8qNNLtjecc_ymXKCMTQp9-wJRKZnjbgQ5fA&s=10",
    time: "2 weeks ago",
    post: "Web Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Bangalore"
  },
  {
    company: "Spotify",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR9XE639CxNDLfJZyDB2l9zjZ-2n20BqBtIwb44HdT0A&s=10",
    time: "3 hours ago",
    post: "UX Researcher",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$44/hr",
    location: "Delhi"
  },
  {
    company: "LinkedIn",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRS6uHWtrq76P_huoHbVy-3Twk3K5uwKFAQke5Tks4XQ&s=10",
    time: "5 hours ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Mumbai"
  }
];

    
    return (
      <div className="card__parent">
        {jobs.map(function(elem,idx ){
            return (
        <div key={idx}>
          <Card
          logo={elem.logo} 
          company={elem.company} 
          time={elem.time} 
          post={elem.post} 
          tag1={elem.tag1} 
          tag2={elem.tag2} 
          pay={elem.pay} 
          location = {elem.location}
          />
          </div>
        )
})}
      </div>
    )
  
}

export default App
