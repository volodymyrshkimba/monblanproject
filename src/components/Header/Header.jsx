import css from "./Header.module.css";

import logo from "../../img/logo.png";
import { useState } from "react";
import DatePicker from "react-datepicker";
import Icon from "../Icon/Icon";

const Header = () => {
  const [selectedDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  return (
    <header className={css.header}>
      <div className={css.container}>
        <img src={logo} alt="logo" width={138} height={138} />
        <div className={css.infoWrapper}>
          <div className={css.titleWrapper}>
            <h1 className={css.title}>monblanproject</h1>
            <button className={css.btn} type="button">
              Start on 17-02-2016
            </button>
          </div>
          <ul className={css.statList}>
            <li>
              870 <span className={css.statName}>posts</span>
            </li>
            <li>
              11,787 <span className={css.statName}>followers</span>
            </li>
            <li>
              112 <span className={css.statName}>following</span>
            </li>
          </ul>
          <div className={css.inputsWrapper}>
            <span className={css.date}>Date</span>
            <div className={css.datepickerWrapper}>
              <DatePicker
                showIcon
                selected={selectedDate}
                onChange={setStartDate}
                selectsStart
                startDate={selectedDate}
                endDate={endDate}
                isClearable
                placeholderText="from"
              />
              <Icon name={"calendar"} w={24} h={24} />
            </div>
            <div className={css.datepickerWrapper}>
              <DatePicker
                showIcon
                selected={endDate}
                onChange={setEndDate}
                selectsEnd
                startDate={selectedDate}
                endDate={endDate}
                minDate={selectedDate}
                isClearable
                placeholderText="09_08_2016"
              />
              <Icon name={"calendar"} w={24} h={24} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
