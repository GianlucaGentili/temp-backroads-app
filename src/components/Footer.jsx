import { pageLinks,socialLinks } from "../Data"

export const Footer = () => {
  return (
    <footer class="section footer">
      <ul class="footer-links">

        {pageLinks.map((link)=>{
          const {id, href, text} = link
          return(
            <li key={id}>
              <a href={href} class="footer-link">{text}</a>
            </li>
          );
        })}

      </ul>
      <ul class="footer-icons">

        {socialLinks.map((link)=>{
          const {id, href, icon} = link
                return(
                  <li key={id}>
                  <a href={href} target='_blank' rel='noreferrer' className="footer-link">
                      <i className={icon}></i>
                  </a>
                  </li>
                );
            })}

      </ul>
      <p class="copyright">
        copyright &copy; Backroads travel tours company
        <span id="date">{new Date().getFullYear()}</span> all rights reserved
      </p>
    </footer>
  )
}
