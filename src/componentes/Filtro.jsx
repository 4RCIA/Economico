import "../styles/filtro.css"

function Filtro(){
    return(
        <div class="filter-container">
            <h2>Filtrar</h2>
            <div class="filter-group">
                <label class="filter-label">Rango de Años</label>
                <div class="input-group">
                    <input type="number" placeholder="Desde" id="year-from" min="1900" max="2100"></input>
                    <span>-</span>
                    <input type="number" placeholder="Hasta" id="year-to" min="1900" max="2100"></input>
                </div>
            </div>
            <div class="filter-group">
                <label class="filter-label">Rango de Precios</label>
                <div class="input-group">
                    <input type="number" placeholder="Desde" id="price-from" min="0"></input>
                    <span>-</span>
                    <input type="number" placeholder="Hasta" id="price-to" min="0"></input>
                </div>
            </div>
            <button class="apply-button">Aplicar Filtros</button>
        </div>
        
    )
}
export default Filtro;