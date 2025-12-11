
import superagent from 'superagent';

const url = 'http://10.0.2.2:9091/job/1';

superagent.get(url)
        .then(res =>{
            console.log(res.text);
        })
        .catch(err => {
            console.error("Error: ", err.mensaje)
        });