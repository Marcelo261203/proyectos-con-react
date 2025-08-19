import React from 'react';
import PrecioCard from './../card/PrecioCard';
import FusionCharts from 'fusioncharts';
import Charts from 'fusioncharts/fusioncharts.charts';
import Widgets from 'fusioncharts/fusioncharts.widgets';
import ReactFC from 'react-fusioncharts';
import FusionTheme from 'fusioncharts/themes/fusioncharts.theme.fusion';

ReactFC.fcRoot(FusionCharts, Charts, Widgets, FusionTheme);

class Body extends React.Component {
    constructor(props) {
        super(props);
        this.BASE_URL = "https://almundo-examen.herokuapp.com/api/";
            this.chartRef = null;
            this.state = {
                cuantos: 'Cargando...',
                ok: "Cargando...",
                hotels: 'Cargando...',
                showChart: false,
                initValue: 0,
                dataSource : {
                    "chart": {
                        "caption": "Estadisticas de registros cargados",
                        "subCaption": "",
                        "xAxisName": "Hora Local",
                        "yAxisName": "Cuantos Hoteles",
                        "numberPrefix": "Total: ",
                        "refreshinterval": "2",
                        "slantLabels": "1",
                        "numdisplaysets": "10",
                        "labeldisplay": "rotate",
                        "showValues": "0",
                        "showRealTimeValue": "0",
                        "theme": "fusion"    
                    },
                    "categories": [{
                        "category": [{
                            "label": this.clientDateTime().toString()
                        }]
                    }],
                    "dataset": [{
                        "data": [{
                            "value": 0
                        }]
                    }]
                }
            };
            this.chartConfigs = {
                type: 'realtimeline',
                renderAt: 'container',
                width: '100%',
                height: '350',
                dataFormat: 'json'
        };
    }

    componentDidMount() {
        this.getDataFor("hoteles", "cuantos");
        this.getDataFor("hoteles", "ok");
        this.getDataFor("hoteles", "hotels");
    }

    startUpdatingData() {
        setInterval(() => {
            // Generar datos mock para el gráfico en tiempo real
            let x_axis = this.clientDateTime();
            let y_axis = Math.floor(Math.random() * 100) + 50;
            this.chartRef.feedData("&label=" + x_axis + "&value=" + y_axis);
        }, 5000);
    }

    getDataFor(hoteles, prop) {
        // Datos mock para simular la API
        const mockData = {
            cuantos: Math.floor(Math.random() * 100) + 50,
            ok: "Activo",
            hotels: {
                stars: Math.floor(Math.random() * 5) + 1
            }
        };

        // Simular delay de red
        setTimeout(() => {
            if(prop === "cuantos"){
                const dataSource = this.state.dataSource;
                dataSource.chart.yAxisMaxValue = parseInt(mockData.cuantos)
                dataSource.chart.yAxisMinValue = parseInt(mockData.cuantos)
                console.log(JSON.stringify(dataSource));
                dataSource.dataset[0]["data"][0].value = mockData.cuantos;
                this.setState({
                    showChart: true,
                    dataSource: dataSource,
                    initValue: mockData.cuantos
                },
                () => {
                    this.startUpdatingData();
                });
            }
            this.setState({
                cuantos: mockData.cuantos,
                hotels: mockData.hotels.stars
            });
        }, 500);
    }

    static addLeadingZero(num){
        return num <=  9 ? "0" + num:num;
    }

    clientDateTime() {
        var date_time = new Date();
        var curr_hour = date_time.getHours();
        var zero_added_curr_hour = Body.addLeadingZero(curr_hour);
        var curr_min = date_time.getMinutes();
        var curr_sec = date_time.getSeconds();
        var curr_time = zero_added_curr_hour + ":" + curr_min + ":" + curr_sec;
        return curr_time;
      }
      getChartRef(chart) {
        this.chartRef = chart;
      }
      render() {
        return (
          <div className="row mt-5 mt-xs-4">
            <div className="col-12 mb-3">
              <div className="card-deck custom-card-deck">
                <PrecioCard
                  header="Registro Total:"
                  src={""}
                  alt="fireSpot"
                  label="(Lugares)"
                  value={this.state.cuantos}
                />
                <PrecioCard
                  header="Estado del Sistema"
                  src={""}
                  alt="fireSpot"
                  label="(Estado)"
                  value={this.state.ok}
                />
                <PrecioCard
                  header="Calificación Promedio"
                  src={""}
                  alt="fireSpot"
                  label="(Estrellas)"
                  value={this.state.hotels}
                />
              </div>
            </div>
            <div className="col-12">
              <div className="card custom-card mb-5 mb-xs-4">
                <div className="card-body">
                  {this.state.showChart ? (
                    <ReactFC
                      {...this.chartConfigs}
                      dataSource={this.state.dataSource}
                      onRender={this.getChartRef.bind(this)}
                    />
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      }
}

export default Body;