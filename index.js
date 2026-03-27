    const buttons = document.querySelectorAll('.botton')
    const body = document.querySelector('body')
    console.log(body);

    buttons.forEach(function(btton) {

    console.log(btton)
    btton.addEventListener('click', function(e) {
        console.log(e)
   
      console.log(e.target) })
    });
    