import styles from "./Layout.module.css"

function Layout({children}) {
  return (
    <>
        <header className={styles.header}>
            <h1>Book App</h1>
            <p><span>MBS</span> | React.js</p>
        </header>
            {children}
        <footer className={styles.footer}>
            <p>Developed by Mohammad Bagher Sajadieh</p>
        </footer>
    </>
  )
}

export default Layout