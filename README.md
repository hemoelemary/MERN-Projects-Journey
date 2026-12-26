# MERN-Projects-Journey
Real World Apps

some notes to remember:

package.json : You can from it customize a script 
{"dev": "node app.js"}
- npm run dev 
- --listen , listent to changes

api : application programming interface

allows two different apps to talk to each other


# codes

1xx inforamtional

2xx success

3xx redirection 301 moved permanenlty

4xx client errors 

400 bad request 403 forbidden 401 

unauthorized 404 not 

found 429 too many request

5xx server errors when something wrong 

happend on server side 

500 inertnal server error

503 service unavailable


- sql vs nosql
sql best for complex queries and relation
nosql best for fast changing or huge amount of data

- middleware
it is just a function runs in middle between request and response


- Rate Limiting and 429 too many requests 

preventing abuse stopping someone from making 1000 login attempts in a minute

protecting servers from getting overwhelmed

<a href='https://app.eraser.io/workspace/GlhY2F7ltehsjZ2z9phZ'>
Board
</a>

# Projects
> ThinkBoard Notes app
<img src='Notes 1.png'/>
<img src='Notes 2.png'/>
<img src='Notes 3.png'/>
<img src='Notes 4.png'/>

I spent 4 days working on a new project 🔥 <br>
<p>My main goal for this project was to try new things and explore new concepts. It’s a full MERN stack project, so I literally spent two days on the backend and two days on the frontend.
Let’s start with the backend:
The first new thing I learned is the concept of rate limiting. If I have multiple users using the application, I want to set a limit for each user to a specific number of requests within a certain timeframe. Imagine if someone sent 1,000 requests to the server in a short period—it could crash if several people did that. </p>
<p>That’s where rate limiting comes in. Using each user's ID, for example, I add middleware to limit requests using Upstash.</p>
<p>The second thing I learned is using the .env file. I’ve been hearing about it for a long time, but I didn't really focus on it until I decided to understand it in this project.
In this file, we store things like our MongoDB URI for the database connection, or the frontend URL that we want to allow in the CORS configuration to connect to the backend.
The third thing I learned is in the package.json file. There is an object called scripts where—whether on the frontend or backend—you can set up shortcuts for commands. For example, npm run app can run node app.js, just like the well-known npm run dev runs vite.
The fourth thing is using timestamps, new, and sort—you’ll see them in the video.
Now, moving on to the frontend:
I used DaisyUI and spent some time exploring it. I found some really powerful and clean components for cards, buttons, and loading states.
I also used lucide-react, which is a great icon library.
I also integrated react-hot-toast for the toast notifications that pop up when you click a button, for instance.
Additionally, I used Axios to create an instance containing the base API URL I want to connect to, so I don't have to repeat the API link and specific headers every single time. After that, I created a services object containing all the CRUD operations I needed (get, put, post, delete) and passed it as props to my pages. That way, I just call the method by its key and pass the id and data (in the case of a put request, for example).
</p>
<h3>Frontend:</h3>
<ul>
<li>React.js</li>
<li>Axios</li>
<li>DaisyUI</li>
<li>lucide-react</li>
<li>react-hot-toast</li>
</ul>
<h3>Backend:</h3>
<ul>
<li>Node.js</li>
<li>Express.js</li>
<li>Nodemon</li>
<li>Mongoose</li>
<li>Upstash</li>
<li>dotenv</li>
</ul>
Honestly, I learned so much from this ❤️