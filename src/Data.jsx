import tour1 from './img/tour-1.jpeg'
import tour2 from './img/tour-2.jpeg'
import tour3 from './img/tour-3.jpeg'
import tour4 from './img/tour-4.jpeg'

export const pageLinks = [
    {id:1, href:'#home', text:'home'},
    {id:2, href:'#about', text:'about'},
    {id:3, href:'#services', text:'services'},
    {id:4, href:'#tours', text:'tours'}
];

export const socialLinks = [
    {id:1, href:'https://www.facebook.com', icon:'fa-brands fa-facebook'},
    {id:2, href:'https://www.twitter.com', icon:'fa-brands fa-twitter'},
    {id:3, href:'https://www.twitch.com', icon:'fa-brands fa-twitch'}
];

export const servicesinfo = [
    {id:1, title:'Saving Money', icon:'fas fa-wallet fa-fw"', text:'lorem ipsum dolor sit amet consectetur adipsicing elit.'},
    {id:2, title:'Endless hiking', icon:'fas fa-tree fa-fw', text:'lorem ipsum dolor sit amet consectetur adipsicing elit.'},
    {id:3, title:'Amazing Comfort', icon:'fas fa-socks fa-fw', text:'lorem ipsum dolor sit amet consectetur adipsicing elit.'}
];

export const tours = [
    {
        id:1, 
        img:tour1, 
        date:'August 26th, 2020', 
        title:'Tibet Adventure', 
        text:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
        location:'China',
        duration:6,
        cost:2100
    },
    {
        id:2, 
        img:tour2, 
        date:'October 1th, 2020', 
        title:'best of java', 
        text:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
        location:'Indonesia',
        duration:11,
        cost:1400
    },
    {
        id:3, 
        img:tour3, 
        date:'September 15th, 2020', 
        title:'Explore hong kong', 
        text:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
        location:'Hong Kong',
        duration:8,
        cost:5000
    },
    {
        id:4, 
        img:tour4, 
        date:'December 5th, 2019', 
        title:'kenya highlights', 
        text:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
        location:'Kenya',
        duration:20,
        cost:3300
    },
];