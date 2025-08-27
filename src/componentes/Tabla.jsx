import "../styles/tabla.css"
import { Pencil, Trash2 } from "lucide-react";

function Tabla(props){
    let titulos=[]
    if (props.activa == 1){
        titulos=["Fuente de ingreso","Total","Fecha"]
        console.log("Entre",props.activa,titulos)
    }
    else if (props.activa == 2){
        titulos=["Gasto","Total","Fecha"]
    }
    else if (props.activa == 3){
        titulos=["Deuda a","Total","Fecha"]
    }
    else if (props.activa == 4){
        titulos=["Efectivo/Cuenta","Total","Fecha"]
    }
    return( 
        <div class="unified-container">

        <div class="filter-row">

            <div class="filter-group">
                <label class="filter-label">Rango de Fechas:</label>
                <div class="input-pair">
                    <input type="date" id="date-from"></input>
                    <span>a</span>
                    <input type="date" id="date-to"></input>
                </div>
            </div>


            <div class="filter-group">
                <label class="filter-label">Rango de Precios:</label>
                <div class="input-pair">
                    <input type="number" placeholder="Desde" id="price-from" min="0"></input>
                    <span>a</span>
                    <input type="number" placeholder="Hasta" id="price-to" min="0"></input>
                </div>
            </div>
            <button className="apply-button">Filtrar</button>
        </div>


        <table>
            <thead>
                <tr>
                    <th>{titulos[0]}</th>
                    <th>{titulos[1]}</th>
                    <th>{titulos[2]}</th>
                    <th>Accion</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Laptop</td>
                    <td>$1,200.00</td>
                    <td>2024-07-25</td>
                    <td>
                        <div className="botones-c">
                            <Pencil />
                            <Trash2 />
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>Teclado mecánico</td>
                    <td>$150.00</td>
                    <td>2024-07-24</td>
                    <td>
                        <div className="botones-c">
                            <Pencil />
                            <Trash2 />
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>Monitor 4K</td>
                    <td>$450.00</td>
                    <td>2024-07-23</td>
                    <td>
                        <div className="botones-c">
                            <Pencil />
                            <Trash2 />
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>Mouse inalámbrico</td>
                    <td>$45.00</td>
                    <td>2024-07-22</td>
                    <td>
                        <div className="botones-c">
                            <Pencil />
                            <Trash2 />
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    )
}

export default Tabla;




