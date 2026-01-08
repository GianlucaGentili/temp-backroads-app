import { servicesinfo } from "../Data"
import { Title } from "./Title"

export const Services = () => {
  return (
    <section className="section services" id="services">

      <Title title='Our' subtitle='Services'/>
      
      <div className="section-center services-center">

        {/* Connected with Data.jsx file*/}
        {servicesinfo.map((service)=>{
          const {id, title, icon, text} = service
          return(
            <article className="service" key={id}>
              <span className="service-icon"><i className={icon}></i></span>
              <div className="service-info">
                <h4 className="service-title">{title}</h4>
                <p className="service-text">{text}</p>
              </div>
            </article>
          );
        })}

      </div>
    </section>
  )
}
