import "./FilterDrawer.css";
import { FiFilter, FiX } from "react-icons/fi";

interface Props {

    open:boolean;

    onClose:()=>void;

    states:string[];
    categories:string[];
    modes:string[];

    selectedState:string;
    setSelectedState:(v:string)=>void;

    selectedCategory:string;
    setSelectedCategory:(v:string)=>void;

    selectedMode:string;
    setSelectedMode:(v:string)=>void;

    selectedStatus:string;
    setSelectedStatus:(v:string)=>void;

    onClear:()=>void;
}

export default function FilterDrawer(props:Props){

    return(

        <>
        {props.open && <div className="drawer-overlay" onClick={props.onClose}/>}

        <div className={`filter-drawer ${props.open ? "open" : ""}`}>

            <div className="drawer-header">

                <h2>
                    <FiFilter/>
                    Filters
                </h2>

                <button onClick={props.onClose}>
                    <FiX/>
                </button>

            </div>

            <div className="drawer-body">

                <label>State</label>

                <select
                    value={props.selectedState}
                    onChange={(e)=>props.setSelectedState(e.target.value)}
                >
                    <option value="">All States</option>

                    {props.states.map(state=>(
                        <option key={state}>{state}</option>
                    ))}

                </select>

                <label>Category</label>

                <select
                    value={props.selectedCategory}
                    onChange={(e)=>props.setSelectedCategory(e.target.value)}
                >
                    <option value="">All Categories</option>

                    {props.categories.map(cat=>(
                        <option key={cat}>{cat}</option>
                    ))}

                </select>

                <label>Application Mode</label>

                <select
                    value={props.selectedMode}
                    onChange={(e)=>props.setSelectedMode(e.target.value)}
                >
                    <option value="">All Modes</option>

                    {props.modes.map(mode=>(
                        <option key={mode}>{mode}</option>
                    ))}

                </select>

                <label>Status</label>

                <select
                    value={props.selectedStatus}
                    onChange={(e)=>props.setSelectedStatus(e.target.value)}
                >
                    <option value="">All Status</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                </select>

            </div>

            <div className="drawer-footer">

                <button
                    className="clear"
                    onClick={props.onClear}
                >
                    Clear
                </button>

                <button
                    className="apply"
                    onClick={props.onClose}
                >
                    Apply
                </button>

            </div>

        </div>
        </>

    );
}