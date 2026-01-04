import React, {Component} from "react";

class TpProps extends Component{
  constructor (props){
    super(props)
    this.state ={
      name:"",
      inputValue : "",
    }

    changing = () =>{
      this.setState({ inputValue: e.target.value });
    }

    clicking = () =>{
      this.setState({ name: this.state.inputValue }); // Set name based on inputValue

    }

  }


  render(){
    return(
      <div>
        <input type="text" placeholder="name" name="SEND" onChange={this.changing} />
        <input type="button" onClick={this.clicking}/>
        <ChildComponent valueName={this.state.input}/>
        hello : {this.state.name}
      </div>
    )
  }

}

export default TpProps;
