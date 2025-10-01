create table users (
    id varchar primary key,
    first_name varchar,
    last_name varchar,
    email varchar unique,
    password varchar,
    address varchar
)

create table posts(
    id varchar primary key,
    title varchar,
    content text,
    slug varchar unique,
    user_id varchar,
    constraint fk_posts_user foreign key (user_id) references users(id)
)

create table comments(
    id varchar primary key,
    content text,
    post_id varchar,
    user_id varchar,
    created_at timestamp default now(),
    constraint fk_comments_post foreign key (post_id) references posts(id),
    constraint fk_comments_user foreign key (user_id) references users(id)   
)