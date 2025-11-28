import { useState } from "react";
import clsx from "clsx";

import Icon from "../Icon/Icon";

import css from "./List.module.css";

import { images } from "../../images";

import heart from "../../img/heart.svg";
import message from "../../img/message.svg";

const List = ({ posts }) => {
  const [tab, setTab] = useState("rows");

  return (
    <div className={css.container}>
      <ul className={css.tabsList}>
        <li>
          <button onClick={() => setTab("rows")} type="button">
            <Icon name="list" w={24} h={22} active={tab === "rows"} />
          </button>
        </li>
        <li>
          <button onClick={() => setTab("tiles")} type="button">
            <Icon name="tiles" w={22} h={22} active={tab === "tiles"} />
          </button>
        </li>
      </ul>
      <ul className={clsx(css.list, css[tab])}>
        {posts.map((post) => (
          <li key={post.id} className={css.listItem}>
            <img
              className={css.img}
              src={images[post.image]}
              alt={post.id}
              width={86}
              height={86}
            />
            <div className={clsx(css.wrapper, css.todayWrapper)}>
              <p className={css.title}>Today</p>
              <div className={css.stats}>
                <span className={css.stat}>
                  <img src={heart} alt="heart" />
                  128
                </span>
                <span className={css.stat}>
                  <img src={message} alt="message" />
                  31
                </span>
              </div>
            </div>
            <div className={css.wrapper}>
              <p className={css.title}>9-08-2016</p>
              <div className={css.stats}>
                <span className={css.stat}>
                  <img src={heart} alt="heart" />
                  67
                </span>
                <span className={css.stat}>
                  <img src={message} alt="message" />
                  22
                </span>
              </div>
            </div>
            <div className={clsx(css.wrapper, css.uploadWrapper)}>
              <p className={clsx(css.title, css.uploadTitle)}>Image upload</p>
              <p className={css.imgDate}>11-04-2016</p>
            </div>
          </li>
        ))}
      </ul>
      <button className={css.loadMoreBtn} type="button">
        Load More
      </button>
    </div>
  );
};

export default List;
