# Gator

This is a news aggregator I built with the help of a course in [Boot.dev](https://www.boot.dev).
It's a little project I used to practice using [Drizzle ORM](https://orm.drizzle.team/) and [PostgreSQL](https://www.postgresql.org/). Gator can scrape RSS feeds from the Internet and provide links to their most recent posts.

## Installation and Config

To install and set up Gator, follow these steps:

1. Ensure you have NVM, NPM, Node.js, and PostgreSQL installed.
2. Ensure the Postgres server is running in the background and create a database named `gator`.
3. Navigate to your system's [HOME directory](https://en.wikipedia.org/wiki/Home_directory).
4. This step requires a database connection string in the form of `"{\"db_url\":\"PROTOCOL://USERNAME:PASSWORD@HOST:PORT/gator?sslmode=disable\"}"`.
   - PROTOCOL: Replace with the database connection protocol.
   - USERNAME: Replace with your
     Postgres username.
   - PASSWORD: Replace with your Postgres password.
   - HOST: Replace with the address of the database host (likely localhost).
   - PORT: Replace with the port the host is listening on.

   Once you have your connection string, use it in the following command, replacing `<connectionString>`.

```
echo <connectionString> > .gatorconfig.json
```

3. Navigate to the directory where you want to store Gator.
4. Run the following commands.

```
git clone https://github.com/stormyflyby/gator.git
nvm use
npm install
npm run generate
npm run migrate
```

## Basic Usage

To begin using Gator, follow these steps:

1. Register a user with the following command, replacing `<username>` with your desired username.

```
npm run start register <username>
```

2. Add one or more feed with the following command. Going forward, Gator will list your feed as `<feedname>` when displaying it. Replace `<URL>` with a URL that links to your feed.

```
npm run start addfeed <feedName> <URL>
```

3. Open a separate terminal. This terminal will run continuously in the background, periodically scraping new posts from your feeds. Begin scraping with the following command, replacing `<collectionInterval>` with a number and one of the following units: `ms`, `s`, `m`, or `h` (e.g. `2500ms`, `7s`, `30m`). An interval of at least five seconds is recommended. _**Be careful with this command, as a small interval can DOS your feeds.**_

```
npm run start agg <collectionInterval>
```

4. Gator should now have some posts for you to view! Use the following command to view the title and a description of each post. The command will display the `<postLimit>` most recent posts, where `<postLimit>` is replaced with an integer. To view the full version of a post, follow its link.

```
npm run start browse <postLimit>
```

## Commands

All commands are run with `npm run start <commandName> <args>`. For example, the `addfeed` command is run with `npm run start addfeed <feedName> <URL>`.

| Command     | Arguments                                                                                                                                              | Behavior                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `addfeed`   | <`feedName`, `URL`><br>`feedName`: the name to be used when the feed is displayed<br>`URL`: the URL of the feed to add                                 | Adds a feed to the database. Using `addfeed` automatically follows the feed for the current user. Other users may follow the feed with follow.                                                                                                                                                                                                                                                                                                                                                            |
| `agg`       | <`collectionInterval`><br>`collectionInterval`: a pair of a number and one of the following units: `ms`, `s`, `m`, or `h` (e.g. `2500ms`, `7s`, `30m`) | Begins continuously cycling through all feeds in the database and scraping them for new posts. Scraped posts are added to the database and may be viewed with browse by users who followed the respective feeds. After scraping a feed, Gator will wait the amount of time defined in `collectionInterval` before scraping the next feed. Scraping can be stopped by a SIGINT signal to the terminal. Ideally, `browse` is run in a background terminal while a separate terminal handles other commands. |
| `browse`    | <`postLimit`><br>`postLimit`: an integer representing the maximum amount of posts for the command to display; can be omitted to default to 2           | Displays the most recent posts scraped from the current user's followed feeds. For each post, Gator displays a title, publish date, description, and link. Follow a post's link to view it.                                                                                                                                                                                                                                                                                                               |
| `feeds`     | None                                                                                                                                                   | Iterates through every feed in the database and displays the name and URL of each feed in addition to the name of the user who added it.                                                                                                                                                                                                                                                                                                                                                                  |
| `follow`    | <`URL`><br>`URL`: the URL of the feed to follow                                                                                                        | Follows a feed as the current user. Does nothing if the feed is already followed or the URL is not associated with a feed already in the database.                                                                                                                                                                                                                                                                                                                                                        |
| `following` | None                                                                                                                                                   | Displays the name of each feed the current user is following.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `login`     | <`username`><br>`username`: the name of the user to login                                                                                              | Sets the current user. Does nothing if the given username is not already registered.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `register`  | <`username`><br>`username`: the name of the user to register                                                                                           | Registers a user and sets them as the current user.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `reset`     | None                                                                                                                                                   | Resets the database, removing all users, feeds, and posts. Following this command, commands that require a current user will do nothing until a new user is registered.                                                                                                                                                                                                                                                                                                                                   |
| `unfollow`  | <`URL`><br>`URL`: the URL of the feed to unfollow                                                                                                      | Unfollows a feed as the current user. Unfollowed feeds will no longer appear in following, and its posts will not appear in browse. Does nothing if the current user is not following a feed with the given URL.                                                                                                                                                                                                                                                                                          |
| `users`     | None                                                                                                                                                   | Displays the names of all registered users and indicates which is the current user.                                                                                                                                                                                                                                                                                                                                                                                                                       |
