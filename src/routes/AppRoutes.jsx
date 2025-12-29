import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Home from "../pages/Home";
import AddOrderPage from "../pages/AddOrderPage";
import Kitchen from "../pages/Kitchen";
import Navbar from "../components/common/Navbar";

export default function AppRoutes() {
  return (
    <Router>
      <Navbar />
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/add" component={AddOrderPage} />
        <Route path="/kitchen" component={Kitchen} />
      </Switch>
    </Router>
  );
}
