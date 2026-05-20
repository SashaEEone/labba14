/* LOCAL STORAGE */

const editable = document.querySelectorAll('[contenteditable="true"]');

editable.forEach((element, index) => {

  const saved = localStorage.getItem(`resume-${index}`);

  if (saved) {
    element.innerHTML = saved;
  }

  element.addEventListener('input', () => {

    localStorage.setItem(
      `resume-${index}`,
      element.innerHTML
    );

  });

});

/* PDF DOWNLOAD */

const downloadBtn = document.getElementById('downloadBtn');

downloadBtn.addEventListener('click', () => {

  const element = document.getElementById('resume');

  const options = {
    margin: 0,
    filename: 'resume.pdf',
    image: {
      type: 'jpeg',
      quality: 1
    },
    html2canvas: {
      scale: 4,
      useCORS: true,
      letterRendering: true
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    },
    pagebreak: {
      mode: ['avoid-all', 'css', 'legacy']
    }
  };

  html2pdf().set(options).from(element).save();

});



