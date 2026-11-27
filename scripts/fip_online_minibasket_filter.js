{
  let YEARS = ["2019"]
  let ROW_SELECTOR = "tr.GL0NKRWDBM, tr.GL0NKRWDBL"
  let BIRTH_DATE_SELECTOR = "div.GL0NKRWDB1G"
  let CNT_SELECTOR = "div.GL0NKRWDF3J"

  let LEGAL_REPRESENTATIVES_SELECTOR = "div.GL0NKRWDILI"
  let HIDE_LEGAL_REPRESENTATIVE = true

  let ADDITIONAL_INFO_SELECTOR = "div.GL0NKRWDDX, div.GL0NKRWDBLI, div.GL0NKRWDHX"
  let HIDE_ADDITIONAL_INFO = true

  let PRINT_PAGE = false

  let rows = document.querySelectorAll(ROW_SELECTOR)
  let cnt = 0

  rows.forEach((el) => {
    let birth_date = el.querySelector(BIRTH_DATE_SELECTOR).textContent

    let condition = YEARS.some((value) => {
      return birth_date.includes(value)
    })
    // console.log(`${birth_date} --> ${condition}`)

    if (condition){
      cnt += 1
    }
    else {
       // el.hidden = true
       el.style.cssText = "display: none !important"
    }
  })

  document.querySelectorAll(CNT_SELECTOR)[1].textContent = cnt

  if (HIDE_LEGAL_REPRESENTATIVE) {
    document
      .querySelectorAll(LEGAL_REPRESENTATIVES_SELECTOR)
      .forEach((el) => {
        let condition = ["codice", "denominazione"].some((value) => {
          return el.textContent.toLowerCase().includes(value)
        })
        if (!condition){
          el.style.cssText = "display: none !important"
        }
    })
  }

  if (HIDE_ADDITIONAL_INFO) {
    document
      .querySelectorAll(ADDITIONAL_INFO_SELECTOR)
      .forEach((el) => {
        el.style.cssText = "display: none !important"
      })
  }

  if (PRINT_PAGE) { window.print() }
}
