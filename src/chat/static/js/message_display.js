$(document).ready(() => {
    let display = $('#display');

    setInterval(() => {
        $.ajax( {
            type: 'GET',
            url: `/getMessages/${room}`,
            success: (response) => {
                console.log(response);
                let isAtBottom = display.scrollTop() + display.innerHeight() >= display[0].scrollHeight;
                display.empty();

                for(let key in response.messages)
                {
                    let rawDate = new Date(response.messages[key].date);
                    let formatedDate = rawDate.toLocaleString('fr-FR', {day: 'numeric', month: 'short', year:'numeric', hour:'2-digit', minute:'2-digit'});
                    let temp = `
                    <div class='darker'>
                        <b>${response.messages[key].user}</b>
                        <p>${response.messages[key].value}</p>
                        <span>${formatedDate}</span>
                    </div>`;
                    display.append(temp);
                }

                if(isAtBottom)
                {
                    display.scrollTop(display[0].scrollHeight);
                }
            }
        })
    }, 500);
});