import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ Объединенная карта северной Онтарио v1 ]]</Title>
        <CodeBox
            language="xml"
        >
            {`<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Карта северной Онтарио</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #e8f4f8 0%, #d4f1f9 100%);
            min-height: 100vh;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        
        .header {
            background: linear-gradient(135deg, #2c5530 0%, #4a7c59 100%);
            color: white;
            padding: 25px;
            text-align: center;
        }
        
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 300;
            letter-spacing: 1px;
        }
        
        .map-container {
            position: relative;
            background: linear-gradient(45deg, #f0f8f0 0%, #e8f5e8 50%, #f0f8f0 100%);
            padding: 30px;
            min-height: 700px;
        }
        
        .region {
            position: absolute;
            border: 2px solid;
            border-radius: 8px;
            padding: 8px;
            background: rgba(255,255,255,0.9);
            backdrop-filter: blur(5px);
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            font-weight: bold;
            text-align: center;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .region:hover {
            transform: scale(1.05);
            box-shadow: 0 6px 25px rgba(0,0,0,0.15);
        }
        
        .north-region {
            top: 50px;
            left: 200px;
            width: 250px;
            height: 120px;
            border-color: #4a90e2;
            color: #2c5282;
            background: linear-gradient(135deg, #ebf4ff 0%, #dbeafe 100%);
        }
        
        .central-region {
            top: 200px;
            left: 150px;
            width: 350px;
            height: 150px;
            border-color: #48bb78;
            color: #2f855a;
            background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%);
        }
        
        .south-region {
            top: 400px;
            left: 100px;
            width: 300px;
            height: 120px;
            border-color: #ed8936;
            color: #c05621;
            background: linear-gradient(135deg, #fffaf0 0%, #fef5e7 100%);
        }
        
        .lake {
            position: absolute;
            background: linear-gradient(135deg, #3182ce 0%, #2c5282 100%);
            border-radius: 50%;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            box-shadow: 0 4px 15px rgba(49,130,206,0.3);
        }
        
        .lake-large {
            width: 80px;
            height: 60px;
            top: 120px;
            left: 500px;
        }
        
        .lake-medium {
            width: 60px;
            height: 45px;
            top: 250px;
            left: 550px;
        }
        
        .lake-small {
            width: 40px;
            height: 30px;
            top: 180px;
            left: 350px;
        }
        
        .river {
            position: absolute;
            height: 3px;
            background: linear-gradient(90deg, #3182ce, #2c5282, #3182ce);
            border-radius: 2px;
            box-shadow: 0 1px 3px rgba(49,130,206,0.3);
        }
        
        .river-horizontal {
            width: 200px;
            top: 300px;
            left: 250px;
        }
        
        .river-vertical {
            width: 3px;
            height: 150px;
            top: 200px;
            left: 400px;
        }
        
        .marker {
            position: absolute;
            width: 12px;
            height: 12px;
            background: #e53e3e;
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(229,62,62,0.4);
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { box-shadow: 0 2px 8px rgba(229,62,62,0.4); }
            50% { box-shadow: 0 2px 8px rgba(229,62,62,0.4), 0 0 0 8px rgba(229,62,62,0.1); }
            100% { box-shadow: 0 2px 8px rgba(229,62,62,0.4); }
        }
        
        .marker-1 { top: 130px; left: 280px; }
        .marker-2 { top: 280px; left: 320px; }
        .marker-3 { top: 450px; left: 250px; }
        
        .legend {
            position: absolute;
            top: 30px;
            right: 30px;
            background: rgba(255,255,255,0.95);
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            font-size: 14px;
        }
        
        .legend-title {
            font-weight: bold;
            margin-bottom: 15px;
            color: #2d3748;
            font-size: 16px;
        }
        
        .legend-item {
            display: flex;
            align-items: center;
            margin-bottom: 8px;
        }
        
        .legend-color {
            width: 20px;
            height: 20px;
            border-radius: 4px;
            margin-right: 10px;
            border: 1px solid #e2e8f0;
        }
        
        .info-panel {
            background: #f7fafc;
            padding: 25px;
            border-top: 3px solid #4a7c59;
        }
        
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        
        .info-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        
        .info-card h3 {
            margin: 0 0 10px 0;
            color: #2d3748;
            font-size: 18px;
        }
        
        .compass {
            position: absolute;
            top: 500px;
            right: 50px;
            width: 60px;
            height: 60px;
            background: radial-gradient(circle, #ffffff 40%, #e2e8f0 100%);
            border: 3px solid #4a7c59;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: #2d3748;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        
        .scale {
            position: absolute;
            bottom: 50px;
            left: 50px;
            background: rgba(255,255,255,0.9);
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #e2e8f0;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Северная Онтарио - Объединенная карта местности</h1>
        </div>
        
        <div class="map-container">
            <!-- Регионы -->
            <div class="region north-region">
                <strong>Район Тимискаминг</strong><br>
                <small>Lady Evelyn-Smoothwater<br>Smith Lake</small>
            </div>
            
            <div class="region central-region">
                <strong>Северный Йорстон</strong><br>
                <small>Центральная лесистая зона<br>Множество озер и рек</small>
            </div>
            
            <div class="region south-region">
                <strong>Район Садбери</strong><br>
                <small>West Montreal River<br>Matachewan</small>
            </div>
            
            <!-- Озера -->
            <div class="lake lake-large">Smoothwater Lake</div>
            <div class="lake lake-medium">Mihell Lake</div>
            <div class="lake lake-small">Smith Lake</div>
            
            <!-- Реки -->
            <div class="river river-horizontal"></div>
            <div class="river river-vertical"></div>
            
            <!-- Отмеченные точки -->
            <div class="marker marker-1"></div>
            <div class="marker marker-2"></div>
            <div class="marker marker-3"></div>
            
            <!-- Легенда -->
            <div class="legend">
                <div class="legend-title">Условные обозначения</div>
                <div class="legend-item">
                    <div class="legend-color" style="background: #3182ce;"></div>
                    Озера и водоемы
                </div>
                <div class="legend-item">
                    <div class="legend-color" style="background: #48bb78;"></div>
                    Лесные зоны
                </div>
                <div class="legend-item">
                    <div class="legend-color" style="background: #e53e3e;"></div>
                    Отмеченные точки
                </div>
                <div class="legend-item">
                    <div class="legend-color" style="background: linear-gradient(90deg, #3182ce, #2c5282);"></div>
                    Реки и водотоки
                </div>
            </div>
            
            <!-- Компас -->
            <div class="compass">N</div>
            
            <!-- Масштаб -->
            <div class="scale">
                <strong>Масштаб:</strong> ~1:500,000<br>
                <small>Примерный размер территории: 150x200 км</small>
            </div>
        </div>
        
        <div class="info-panel">
            <h2>Характеристики территории</h2>
            <div class="info-grid">
                <div class="info-card">
                    <h3>География</h3>
                    <p>Канадский щит с характерным рельефом. Многочисленные озера ледникового происхождения, густая речная сеть, преимущественно хвойные леса.</p>
                </div>
                <div class="info-card">
                    <h3>Гидрография</h3>
                    <p>Крупные озера: Smoothwater Lake, Lake Nipissing (частично). Реки: West Montreal River, Mississagi River. Множество малых озер и ручьев.</p>
                </div>
                <div class="info-card">
                    <h3>Административное деление</h3>
                    <p>Территория охватывает части округов Тимискаминг и Садбери, включая муниципалитеты Matachewan, North Bay и прилегающие районы.</p>
                </div>
                <div class="info-card">
                    <h3>Природные особенности</h3>
                    <p>Бореальные леса, многочисленные озера, характерные для Канадского щита скальные выходы. Район популярен для рыбалки и охоты.</p>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`}
        </CodeBox>
    </Chapter>
);
